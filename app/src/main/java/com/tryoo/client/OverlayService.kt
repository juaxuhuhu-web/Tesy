package com.tryoo.client

import android.annotation.SuppressLint
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.app.AppOpsManager
import android.app.usage.UsageEvents
import android.app.usage.UsageStatsManager
import android.content.ClipData
import android.content.ClipboardManager
import android.graphics.BitmapFactory
import android.graphics.drawable.BitmapDrawable
import android.widget.ImageView
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.graphics.Color
import android.graphics.PixelFormat
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.os.VibrationEffect
import android.os.Vibrator
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.WindowManager
import android.widget.Button
import android.widget.CheckBox
import android.widget.LinearLayout
import android.widget.SeekBar
import android.widget.TextView
import android.widget.Toast
import kotlin.math.abs

/**
 * Runs while you play: the link Minecraft connects to, the floating "T" bubble (tap it for the menu) and the game buttons.
 * Each button is its own small window, so touches anywhere else go straight to Minecraft.
 */
class OverlayService : Service() {

    companion object {
        const val ACTION_STOP = "com.tryoo.client.STOP"
        @Volatile var running = false
        @Volatile var connected = false
    }

    private lateinit var wm: WindowManager
    private val main = Handler(Looper.getMainLooper())
    private var link: GameLink? = null
    private var bubble: ImageView? = null
    private var menu: View? = null
    private var menuStatus: TextView? = null
    private val buttonViews = mutableMapOf<String, ImageView>()
    private var moveMode = false
    private var shown = true            // false while another app than Minecraft is on screen
    private var lastPkg: String? = null

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        running = true
        wm = getSystemService(WINDOW_SERVICE) as WindowManager
        goForeground()
        try {
            link = GameLink(Buttons.PORT) { c -> main.post { connected = c; refreshStatus() } }.also { it.start() }
        } catch (e: Exception) {
            Toast.makeText(this, "Tryoo Client: couldn't open port ${Buttons.PORT}: ${e.message}", Toast.LENGTH_LONG).show()
        }
        addBubble()
        addButtons()
        main.post(watch)
    }

    // ------------------------------------------------------------------ only over Minecraft
    /** every 0.7 s: is Minecraft the app on screen? (needs "Usage access"; without it the buttons always show) */
    private val watch = object : Runnable {
        override fun run() {
            if (!running) return
            if (hasUsageAccess(this@OverlayService)) {
                val p = foregroundApp()
                if (p != null) lastPkg = p
                setShown(lastPkg == null || lastPkg == Buttons.MINECRAFT)
            } else setShown(true)
            main.postDelayed(this, 700)
        }
    }

    private fun foregroundApp(): String? {
        val um = getSystemService(USAGE_STATS_SERVICE) as UsageStatsManager
        val now = System.currentTimeMillis()
        val ev = um.queryEvents(now - 15_000, now); val e = UsageEvents.Event(); var last: String? = null
        @Suppress("DEPRECATION")
        while (ev.hasNextEvent()) { ev.getNextEvent(e); if (e.eventType == UsageEvents.Event.MOVE_TO_FOREGROUND) last = e.packageName }
        return last
    }

    private fun setShown(on: Boolean) {
        if (on == shown) return
        shown = on
        if (on) { addBubble(); addButtons() }
        else {
            menu?.let { try { wm.removeView(it) } catch (_: Exception) {} }; menu = null; menuStatus = null
            bubble?.let { try { wm.removeView(it) } catch (_: Exception) {} }; bubble = null
            buttonViews.values.forEach { try { wm.removeView(it) } catch (_: Exception) {} }; buttonViews.clear()
        }
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (intent?.action == ACTION_STOP) { stopSelf(); return START_NOT_STICKY }
        return START_STICKY
    }

    override fun onDestroy() {
        running = false; connected = false
        try { link?.stop(500) } catch (_: Exception) {}
        listOfNotNull(bubble, menu).plus(buttonViews.values).forEach { v -> try { wm.removeView(v) } catch (_: Exception) {} }
        buttonViews.clear()
        super.onDestroy()
    }

    // ------------------------------------------------------------------ foreground notification (Android needs one)
    private fun goForeground() {
        val nm = getSystemService(NOTIFICATION_SERVICE) as NotificationManager
        if (Build.VERSION.SDK_INT >= 26) nm.createNotificationChannel(NotificationChannel("tryoo", "Tryoo Client", NotificationManager.IMPORTANCE_LOW))
        val stop = PendingIntent.getService(this, 1, Intent(this, OverlayService::class.java).setAction(ACTION_STOP), PendingIntent.FLAG_IMMUTABLE)
        val open = PendingIntent.getActivity(this, 2, Intent(this, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE)
        @Suppress("DEPRECATION")
        val n: Notification = Notification.Builder(this, "tryoo")
            .setSmallIcon(android.R.drawable.ic_menu_compass)
            .setContentTitle("Tryoo Client is running")
            .setContentText("Floating buttons are on. In your world: /connect 127.0.0.1:${Buttons.PORT}")
            .setContentIntent(open)
            .addAction(Notification.Action.Builder(null, "Stop", stop).build())
            .setOngoing(true)
            .build()
        if (Build.VERSION.SDK_INT >= 34) startForeground(7, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE)
        else startForeground(7, n)
    }

    // ------------------------------------------------------------------ helpers
    /** the pixel-art pictures, kept sharp (no smoothing) */
    private fun pixel(res: Int) = BitmapDrawable(resources, BitmapFactory.decodeResource(resources, res, BitmapFactory.Options().apply { inScaled = false }))
        .apply { isFilterBitmap = false; setAntiAlias(false) }

    private fun copyConnect() {
        (getSystemService(CLIPBOARD_SERVICE) as ClipboardManager).setPrimaryClip(ClipData.newPlainText("connect", Buttons.CONNECT))
        Toast.makeText(this, "Copied: ${Buttons.CONNECT} - paste it in Minecraft chat", Toast.LENGTH_LONG).show()
    }
    private fun dp(v: Int) = (v * resources.displayMetrics.density).toInt()

    private fun params(w: Int, h: Int, x: Int, y: Int) = WindowManager.LayoutParams(
        w, h, WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
        WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS,
        PixelFormat.TRANSLUCENT
    ).apply { gravity = Gravity.TOP or Gravity.START; this.x = x; this.y = y }

    private fun circle(color: Int, stroke: Int = Color.WHITE) = GradientDrawable().apply {
        shape = GradientDrawable.OVAL; setColor(color); setStroke(dp(2), stroke)
    }

    private fun buzz() {
        try {
            val v = getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
            if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createOneShot(18, VibrationEffect.DEFAULT_AMPLITUDE))
        } catch (_: Exception) {}
    }

    /** drag a window around; tap (no real movement) calls onTap; onDrop gets the final position */
    @SuppressLint("ClickableViewAccessibility")
    private fun draggable(v: View, lp: WindowManager.LayoutParams, canDrag: () -> Boolean, onTap: () -> Unit, onDrop: (Int, Int) -> Unit) {
        var sx = 0; var sy = 0; var tx = 0f; var ty = 0f; var moved = false
        v.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { sx = lp.x; sy = lp.y; tx = e.rawX; ty = e.rawY; moved = false; true }
                MotionEvent.ACTION_MOVE -> {
                    val dx = e.rawX - tx; val dy = e.rawY - ty
                    if (canDrag() && (moved || abs(dx) > dp(6) || abs(dy) > dp(6))) {
                        moved = true; lp.x = sx + dx.toInt(); lp.y = sy + dy.toInt(); wm.updateViewLayout(v, lp)
                    }
                    true
                }
                MotionEvent.ACTION_UP -> { if (moved) onDrop(lp.x, lp.y) else onTap(); true }
                else -> true
            }
        }
    }

    // ------------------------------------------------------------------ the "T" bubble and its menu
    private fun addBubble() {
        if (!shown || bubble != null) return
        val b = ImageView(this).apply { scaleType = ImageView.ScaleType.FIT_XY }
        val lp = params(dp(44), dp(44), dp(8), dp(120))
        draggable(b, lp, { true }, { toggleMenu() }, { _, _ -> })
        wm.addView(b, lp); bubble = b
        refreshStatus()
    }

    private fun refreshStatus() {
        bubble?.setImageDrawable(pixel(if (connected) R.drawable.bubble_on else R.drawable.bubble_off))
        menuStatus?.text = if (connected) "Minecraft: connected" else "Minecraft: not connected\nIn your world (cheats on) type:\n/connect 127.0.0.1:${Buttons.PORT}"
        menuStatus?.setTextColor(if (connected) 0xFF81C784.toInt() else 0xFFEF9A9A.toInt())
    }

    private fun toggleMenu() {
        menu?.let { try { wm.removeView(it) } catch (_: Exception) {}; menu = null; menuStatus = null; return }
        val box = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL; setPadding(dp(14), dp(12), dp(14), dp(12))
            background = GradientDrawable().apply { setColor(0xEE202124.toInt()); cornerRadius = dp(12).toFloat() }
        }
        fun label(t: String, size: Float = 14f, bold: Boolean = false) = TextView(this).apply {
            text = t; setTextColor(Color.WHITE); textSize = size; if (bold) typeface = Typeface.DEFAULT_BOLD
        }
        box.addView(label("Tryoo Client", 17f, true))
        menuStatus = label("").also { box.addView(it) }
        refreshStatus()
        box.addView(label("Buttons on screen:", 14f, true).apply { setPadding(0, dp(8), 0, 0) })
        for (gb in Buttons.all) {
            box.addView(CheckBox(this).apply {
                text = gb.label; setTextColor(Color.WHITE); isChecked = Buttons.isOn(this@OverlayService, gb.id)
                setOnCheckedChangeListener { _, on -> Buttons.setOn(this@OverlayService, gb.id, on); addButtons() }
            })
        }
        box.addView(CheckBox(this).apply {
            text = "Move buttons (drag them, then untick)"; setTextColor(Color.WHITE); isChecked = moveMode
            setOnCheckedChangeListener { _, on -> moveMode = on; addButtons() }
        })
        box.addView(label("Button size").apply { setPadding(0, dp(6), 0, 0) })
        box.addView(SeekBar(this).apply {
            max = 64; progress = Buttons.size(this@OverlayService) - 40
            setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {
                override fun onProgressChanged(s: SeekBar?, p: Int, fromUser: Boolean) { if (fromUser) { Buttons.setSize(this@OverlayService, 40 + p); addButtons() } }
                override fun onStartTrackingTouch(s: SeekBar?) {}
                override fun onStopTrackingTouch(s: SeekBar?) {}
            })
        })
        val row = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; setPadding(0, dp(6), 0, 0) }
        box.addView(Button(this).apply { text = "Copy connect command"; setOnClickListener { copyConnect() } })
        row.addView(Button(this).apply { text = "Close"; setOnClickListener { toggleMenu() } })
        row.addView(Button(this).apply { text = "Stop client"; setOnClickListener { stopSelf() } })
        box.addView(row)
        val lp = params(dp(280), WindowManager.LayoutParams.WRAP_CONTENT, dp(64), dp(40))
        wm.addView(box, lp); menu = box
    }

    // ------------------------------------------------------------------ the game buttons
    private fun addButtons() {
        buttonViews.values.forEach { try { wm.removeView(it) } catch (_: Exception) {} }
        buttonViews.clear()
        if (!shown) return
        val size = dp(Buttons.size(this))
        val dm = resources.displayMetrics
        var i = 0
        for (gb in Buttons.all) {
            if (!Buttons.isOn(this, gb.id)) { i++; continue }
            var x = Buttons.x(this, gb.id); var y = Buttons.y(this, gb.id)
            if (x < 0 || y < 0) { x = dm.widthPixels - size - dp(24) - i * (size + dp(10)); y = dm.heightPixels / 2 - size / 2 }
            val v = ImageView(this).apply {
                scaleType = ImageView.ScaleType.FIT_XY; setImageDrawable(pixel(gb.icon)); contentDescription = gb.label
                if (moveMode) { setPadding(dp(3), dp(3), dp(3), dp(3)); background = GradientDrawable().apply { setColor(0x55FFEB3B); setStroke(dp(2), Color.YELLOW) } }
            }
            val lp = params(size, size, x, y)
            draggable(v, lp, { moveMode }, {
                if (moveMode) return@draggable
                buzz()
                val ok = link?.runCommand(gb.command) ?: false
                if (!ok) copyConnect()
                v.alpha = 0.5f; main.postDelayed({ v.alpha = 1f }, 120)
            }, { nx, ny -> Buttons.setPos(this, gb.id, nx, ny) })
            wm.addView(v, lp); buttonViews[gb.id] = v
            i++
        }
    }
}
