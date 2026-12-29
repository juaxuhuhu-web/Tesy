package com.tryoo.client

import android.annotation.SuppressLint
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.graphics.BitmapFactory
import android.graphics.PixelFormat
import android.graphics.Typeface
import android.graphics.drawable.BitmapDrawable
import android.graphics.drawable.Drawable
import android.graphics.drawable.GradientDrawable
import android.os.Build
import android.os.Handler
import android.os.IBinder
import android.os.Looper
import android.os.SystemClock
import android.os.VibrationEffect
import android.os.Vibrator
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.widget.FrameLayout
import android.widget.GridLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.SeekBar
import android.widget.Switch
import android.widget.TextView
import android.widget.Toast
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min

/**
 * Runs while you play: the floating "T" bubble (tap it for the menu), the game buttons, and the link Minecraft connects to.
 * Each button is its own small window, so touches anywhere else go straight to Minecraft, and with split touch Minecraft's
 * own buttons keep working while you hold one of these.
 */
class OverlayService : Service() {

    companion object {
        const val ACTION_STOP = "com.tryoo.client.STOP"
        @Volatile var running = false
        @Volatile var connected = false
    }

    // the panel's look
    private val CYAN = 0xFF00E5FF.toInt()
    private val DIM = 0xFF0E4A57.toInt()
    private val BG = 0xF00A0F1A.toInt()
    private val BG2 = 0xF0111A2B.toInt()
    private val TXT = 0xFFD8FBFF.toInt()
    private val SUB = 0xFF8FB8C2.toInt()
    private val AMBER = 0xFFFFC857.toInt()
    private val RED = 0xFFFF6B6B.toInt()
    private val GREEN = 0xFF69F0AE.toInt()

    private lateinit var wm: WindowManager
    private val main = Handler(Looper.getMainLooper())
    private var link: GameLink? = null
    private val pics = mutableMapOf<Int, android.graphics.Bitmap>()

    private var bubble: ImageView? = null
    private var panel: View? = null
    private var panelStatus: TextView? = null
    private var content: FrameLayout? = null
    private val rail = mutableListOf<TextView>()

    private val buttonViews = mutableMapOf<String, ImageView>()
    private val buttonParams = mutableMapOf<String, WindowManager.LayoutParams>()

    // editor
    private var editing = false
    private val editLooks = mutableMapOf<String, Buttons.Look>()
    private var selected: String? = null
    private var toolbar: View? = null
    private var tbTitle: TextView? = null
    private var tbSize: SeekBar? = null
    private var tbAlpha: SeekBar? = null
    private var tbSizeTxt: TextView? = null
    private var tbAlphaTxt: TextView? = null
    private var lastHint = 0L
    // once linked, the buttons show only while a gun is in your hand (the addon answers "wc:btn held" every 0.12 s)
    @Volatile private var gunHeld = false
    private var lastReply = 0L
    private var asking = false
    private var askedAt = 0L
    private val poll = object : Runnable {
        override fun run() {
            if (!running) return
            val l = link
            // (1.9) one question at a time, the next one the moment the answer is back: asking every 0.12 s piled questions up in
            // Minecraft's queue, so each answer came later and later (the buttons took a second or more to show)
            val now = SystemClock.uptimeMillis()
            if (l != null && connected && (!asking || now - askedAt > 1000)) {
                asking = true; askedAt = now
                // "wc:gun" / "wc:none" from Wolf Corporation; a reply without either (an older addon) shows them
                l.ask("wc:btn held") { msg -> main.post {
                    asking = false; lastReply = SystemClock.uptimeMillis(); setGun(msg.contains("wc:gun") || !msg.contains("wc:none"))
                    main.removeCallbacks(this); main.postDelayed(this, 40)
                } }
            }
            if (!connected || SystemClock.uptimeMillis() - lastReply > 2000) setGun(false)   // not linked / no answer: hidden
            main.postDelayed(this, 120)
        }
    }
    private fun setGun(g: Boolean) { if (g != gunHeld) { gunHeld = g; applyVisibility() } }

    /** hidden buttons let every touch through to Minecraft */
    private fun applyVisibility() {
        // hidden until Tryoo Client is linked AND a gun is in your hand (Q is always there)
        buttonViews.forEach { (id, v) ->
            val lp = buttonParams[id] ?: return@forEach
            val always = Buttons.all.firstOrNull { it.id == id }?.always == true
            val show = editing || always || (connected && gunHeld)
            val f = if (show) lp.flags and WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE.inv() else lp.flags or WindowManager.LayoutParams.FLAG_NOT_TOUCHABLE
            v.visibility = if (show) View.VISIBLE else View.INVISIBLE
            if (f != lp.flags) { lp.flags = f; try { wm.updateViewLayout(v, lp) } catch (_: Exception) {} }
        }
    }

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        running = true
        wm = getSystemService(WINDOW_SERVICE) as WindowManager
        goForeground()
        // the link to Minecraft is opened only when it's needed (first button press, or CONNECT in the menu),
        // so nothing of Tryoo Client listens while Minecraft starts or loads a world
        addBubble()
        addButtons()
        main.post(poll)
    }

    override fun onConfigurationChanged(newConfig: android.content.res.Configuration) {
        super.onConfigurationChanged(newConfig)
        if (!editing) addButtons()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        if (intent?.action == ACTION_STOP) { stopSelf(); return START_NOT_STICKY }
        return START_STICKY
    }

    override fun onDestroy() {
        running = false; connected = false
        try { link?.runCommand("wc:btn unlink") } catch (_: Exception) {}      // the addon's own controls come back at once
        try { link?.stop(500) } catch (_: Exception) {}
        listOfNotNull(bubble, panel, toolbar).plus(buttonViews.values).forEach { v -> try { wm.removeView(v) } catch (_: Exception) {} }
        buttonViews.clear(); buttonParams.clear()
        super.onDestroy()
    }

    private fun ensureLink(): Boolean {
        if (link != null) return true
        return try {
            link = GameLink(Buttons.PORT) { c -> main.post { connected = c; refreshStatus(); applyVisibility() } }.also { it.start() }
            true
        } catch (e: Exception) {
            Toast.makeText(this, "Tryoo Client: couldn't open port ${Buttons.PORT}: ${e.message}", Toast.LENGTH_LONG).show()
            false
        }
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
            .setContentText("Tap the T bubble for the menu. Stop here when you're done playing.")
            .setContentIntent(open)
            .addAction(Notification.Action.Builder(null, "Stop", stop).build())
            .setOngoing(true)
            .build()
        if (Build.VERSION.SDK_INT >= 34) startForeground(7, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE)
        else startForeground(7, n)
    }

    // ------------------------------------------------------------------ helpers
    /** the pixel-art pictures, kept sharp (no smoothing); each picture is decoded once, each view gets its own drawable */
    private fun pixel(res: Int): Drawable {
        val bmp = pics.getOrPut(res) { BitmapFactory.decodeResource(resources, res, BitmapFactory.Options().apply { inScaled = false }) }
        return BitmapDrawable(resources, bmp).apply { isFilterBitmap = false; setAntiAlias(false) }
    }

    private fun dp(v: Int) = (v * resources.displayMetrics.density).toInt()
    /** the whole screen as Minecraft uses it: sideways, whatever way the phone was held when the client started */
    private fun real(): android.util.DisplayMetrics {
        val dm = android.util.DisplayMetrics()
        @Suppress("DEPRECATION") wm.defaultDisplay.getRealMetrics(dm)
        return dm
    }
    private fun screenW() = real().let { max(it.widthPixels, it.heightPixels) }
    private fun screenH() = real().let { min(it.widthPixels, it.heightPixels) }

    private fun params(w: Int, h: Int, x: Int, y: Int) = WindowManager.LayoutParams(
        w, h, WindowManager.LayoutParams.TYPE_APPLICATION_OVERLAY,
        WindowManager.LayoutParams.FLAG_NOT_FOCUSABLE or WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS or
            WindowManager.LayoutParams.FLAG_SPLIT_TOUCH,
        PixelFormat.TRANSLUCENT
    ).apply { gravity = Gravity.TOP or Gravity.START; this.x = x; this.y = y }

    private fun neon(fill: Int, stroke: Int = CYAN, r: Int = 3, dash: Boolean = false) = GradientDrawable().apply {
        setColor(fill); cornerRadius = dp(r).toFloat()
        if (dash) setStroke(dp(2), stroke, dp(5).toFloat(), dp(3).toFloat()) else setStroke(dp(1), stroke)
    }

    private fun tv(t: String, size: Float, color: Int = TXT, bold: Boolean = false) = TextView(this).apply {
        text = t; textSize = size; setTextColor(color); letterSpacing = 0.06f
        typeface = Typeface.create(Typeface.MONOSPACE, if (bold) Typeface.BOLD else Typeface.NORMAL)
    }

    private fun chip(t: String, color: Int = CYAN, onTap: () -> Unit) = tv(t, 13f, color, true).apply {
        gravity = Gravity.CENTER; setPadding(dp(12), dp(7), dp(12), dp(7)); background = neon(0x2200E5FF, color)
        setOnClickListener { onTap() }
    }

    private fun copyConnect() {
        (getSystemService(CLIPBOARD_SERVICE) as ClipboardManager).setPrimaryClip(ClipData.newPlainText("connect", Buttons.CONNECT))
        Toast.makeText(this, "Copied: ${Buttons.CONNECT} - paste it in Minecraft chat", Toast.LENGTH_LONG).show()
    }

    private fun buzz() {
        try {
            val v = getSystemService(Context.VIBRATOR_SERVICE) as Vibrator
            if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createOneShot(15, VibrationEffect.DEFAULT_AMPLITUDE))
        } catch (_: Exception) {}
    }

    /** send one command to Minecraft; if it isn't linked yet, open the link and copy the /connect line (at most every 3 s) */
    private fun send(cmd: String, hint: Boolean) {
        if (link?.runCommand(cmd) == true) return
        ensureLink()
        val now = SystemClock.uptimeMillis()
        if (hint && now - lastHint > 3000) { lastHint = now; copyConnect() }
    }

    // ------------------------------------------------------------------ the "T" bubble
    @SuppressLint("ClickableViewAccessibility")
    private fun addBubble() {
        if (bubble != null) return
        val b = ImageView(this).apply { scaleType = ImageView.ScaleType.FIT_XY }
        val lp = params(dp(44), dp(44), dp(8), dp(120))
        var sx = 0; var sy = 0; var tx = 0f; var ty = 0f; var moved = false
        b.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { sx = lp.x; sy = lp.y; tx = e.rawX; ty = e.rawY; moved = false }
                MotionEvent.ACTION_MOVE -> {
                    val dx = e.rawX - tx; val dy = e.rawY - ty
                    if (moved || abs(dx) > dp(6) || abs(dy) > dp(6)) { moved = true; lp.x = sx + dx.toInt(); lp.y = sy + dy.toInt(); wm.updateViewLayout(b, lp) }
                }
                MotionEvent.ACTION_UP -> if (!moved && !editing) togglePanel()
            }
            true
        }
        wm.addView(b, lp); bubble = b
        refreshStatus()
    }

    private fun refreshStatus() {
        bubble?.setImageDrawable(pixel(if (connected) R.drawable.bubble_on else R.drawable.bubble_off))
        panelStatus?.text = if (connected) "● LINKED" else "○ NOT LINKED"
        panelStatus?.setTextColor(if (connected) GREEN else RED)
    }

    // ------------------------------------------------------------------ the menu panel: ABOUT / BUTTONS / EDIT on the left
    private fun closePanel() {
        panel?.let { try { wm.removeView(it) } catch (_: Exception) {} }
        panel = null; panelStatus = null; content = null; rail.clear()
    }

    private fun togglePanel() {
        if (panel != null) { closePanel(); return }
        val root = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; background = neon(BG, CYAN, 6); setPadding(dp(1), dp(1), dp(1), dp(1)) }

        val left = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL; setPadding(dp(10), dp(10), dp(10), dp(10)); background = neon(BG2, DIM, 6)
        }
        left.addView(tv("TRYOO", 18f, CYAN, true))
        left.addView(tv("// CLIENT v1.6", 10f, SUB))
        left.addView(View(this).apply { setBackgroundColor(DIM) }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(1)).apply { topMargin = dp(8); bottomMargin = dp(8) })
        val tabs = listOf("01  ABOUT", "02  BUTTONS", "03  EDIT")
        tabs.forEachIndexed { i, t ->
            val item = tv(t, 13f, TXT, true).apply {
                setPadding(dp(10), dp(9), dp(10), dp(9))
                setOnClickListener { if (i == 2) startEditor() else showTab(i) }
            }
            left.addView(item, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply { bottomMargin = dp(4) })
            rail.add(item)
        }
        left.addView(View(this), LinearLayout.LayoutParams(1, 0, 1f))
        panelStatus = tv("", 11f, RED, true).also { left.addView(it) }
        val row = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; setPadding(0, dp(6), 0, 0) }
        row.addView(chip("LINK") { ensureLink(); copyConnect() })
        row.addView(View(this), LinearLayout.LayoutParams(dp(6), 1))
        row.addView(chip("✕", AMBER) { closePanel() })
        left.addView(row)
        left.addView(chip("STOP CLIENT", RED) { stopSelf() }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT).apply { topMargin = dp(6) })

        val right = FrameLayout(this).apply { setPadding(dp(12), dp(10), dp(12), dp(10)) }
        root.addView(left, LinearLayout.LayoutParams(dp(150), ViewGroup.LayoutParams.MATCH_PARENT))
        root.addView(right, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.MATCH_PARENT, 1f))
        content = right

        val w = min((screenW() * 0.92).toInt(), dp(600))
        val h = min((screenH() * 0.88).toInt(), dp(340))
        val lp = params(w, h, 0, 0).apply { gravity = Gravity.CENTER }
        wm.addView(root, lp); panel = root
        refreshStatus()
        showTab(1)
    }

    private fun showTab(i: Int) {
        rail.forEachIndexed { k, v ->
            v.background = if (k == i) neon(0x3300E5FF, CYAN) else null
            v.setTextColor(if (k == i) CYAN else TXT)
        }
        val c = content ?: return
        c.removeAllViews()
        val scroll = ScrollView(this)
        c.addView(scroll, FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT))
        when (i) {
            0 -> {
                val box = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
                box.addView(tv("ABOUT", 16f, CYAN, true))
                box.addView(tv(
                    "Tryoo Client puts Wolf Corporation's gun buttons on top of Minecraft Bedrock, with TaCZ's own touch-button pictures.\n\n" +
                    "• AIM - aim in / out\n• FIRE - hold to shoot\n• RELOAD - reload\n• INSPECT - inspect the gun\n• ATTACHMENTS - the attachment screen\n" +
                    "• FIRE MODE - auto / semi / burst\n• MELEE - hit with the gun\n• PRONE - lie down / get up\n• SIGHT - next zoom, or the scope's other sight (VUDU side dot, HAMR / AMG-10 top dot)\n\n" +
                    "The gun buttons stay hidden until Tryoo Client is linked and a gun is in your hand. Q is always on screen.\n" +
                    "While linked, Minecraft's own buttons work as normal (crouch, use and attack don't aim, shoot or reload).\n\n" +
                    "How it links: in your world (cheats on, Settings > General > Require Encrypted Websockets OFF), type\n" +
                    "${Buttons.CONNECT}\nonce each time you join. Tap LINK on the left to copy it. The T bubble turns green when it's linked.\n\n" +
                    "BUTTONS: turn each button on or off.\nEDIT: move, resize and fade each button, then SAVE.\n\n" +
                    "Needs Wolf Corporation v1.4.62 or newer in the world.\n\n" +
                    "Button pictures: TaCZ Bedrock (GPL-3.0).", 12f, TXT).apply { setPadding(0, dp(6), 0, 0) })
                scroll.addView(box)
            }
            1 -> {
                val box = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
                box.addView(tv("BUTTONS", 16f, CYAN, true))
                val grid = GridLayout(this).apply { columnCount = 2; setPadding(0, dp(6), 0, 0) }
                for (gb in Buttons.all) {
                    val cell = LinearLayout(this).apply {
                        orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL
                        setPadding(dp(8), dp(8), dp(8), dp(8)); background = neon(BG2, DIM)
                    }
                    cell.addView(ImageView(this).apply { setImageDrawable(pixel(gb.icon)); scaleType = ImageView.ScaleType.FIT_XY }, LinearLayout.LayoutParams(dp(42), dp(42)))
                    val txt = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setPadding(dp(8), 0, dp(4), 0) }
                    txt.addView(tv(gb.label, 12f, CYAN, true))
                    txt.addView(tv(gb.about, 10f, SUB))
                    cell.addView(txt, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
                    cell.addView(Switch(this).apply {
                        isChecked = Buttons.isOn(this@OverlayService, gb.id)
                        setOnCheckedChangeListener { _, on -> Buttons.setOn(this@OverlayService, gb.id, on); addButtons() }
                    })
                    grid.addView(cell, GridLayout.LayoutParams(GridLayout.spec(GridLayout.UNDEFINED), GridLayout.spec(GridLayout.UNDEFINED, 1f)).apply {
                        width = 0; setMargins(dp(3), dp(3), dp(3), dp(3))
                    })
                }
                box.addView(grid, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT))
                scroll.addView(box)
            }
        }
    }

    // ------------------------------------------------------------------ the game buttons
    private fun lookOf(id: String): Buttons.Look = if (editing) editLooks.getOrPut(id) { Buttons.look(this, id) } else Buttons.look(this, id)

    private fun frame(id: String): Drawable? = if (!editing) null else if (id == selected) neon(0x33FFC857, AMBER, 4, true) else neon(0x2200E5FF, CYAN, 4, true)

    private fun addButtons() {
        buttonViews.values.forEach { try { wm.removeView(it) } catch (_: Exception) {} }
        buttonViews.clear(); buttonParams.clear()
        var i = 0
        for (gb in Buttons.all) {
            if (!Buttons.isOn(this, gb.id)) continue
            val l = lookOf(gb.id)
            val size = dp(l.sizeDp)
            if (l.x >= 0 && l.y >= 0) {         // keep every button on the screen
                l.x = min(l.x, max(0, screenW() - size)); l.y = min(l.y, max(0, screenH() - size))
            }
            if (l.x < 0 || l.y < 0) {           // not placed yet: a column on the right, middle of the screen
                val col = i / 3; val rowI = i % 3
                l.x = screenW() - size - dp(24) - col * (size + dp(10))
                l.y = screenH() / 2 - (size * 3 + dp(20)) / 2 + rowI * (size + dp(10))
                if (!editing) Buttons.saveLook(this, gb.id, l)
            }
            val v = ImageView(this).apply {
                scaleType = ImageView.ScaleType.FIT_XY; setImageDrawable(pixel(gb.icon)); contentDescription = gb.label
                alpha = l.alpha / 100f
                if (editing) { background = frame(gb.id); setPadding(dp(2), dp(2), dp(2), dp(2)) }
            }
            val lp = params(size, size, l.x, l.y)
            if (editing) editTouch(v, lp, gb, l) else playTouch(v, gb)
            wm.addView(v, lp); buttonViews[gb.id] = v; buttonParams[gb.id] = lp
            i++
        }
        applyVisibility()
    }

    /** playing: the command goes out the moment you touch (not when you let go); the TaCZ pressed picture shows while held */
    @SuppressLint("ClickableViewAccessibility")
    private fun playTouch(v: ImageView, gb: GameButton) {
        val normal = pixel(gb.icon); val pressed = pixel(gb.iconPressed)
        v.setImageDrawable(normal)
        v.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> {
                    send(gb.down, true)
                    v.setImageDrawable(pressed); v.scaleX = 0.92f; v.scaleY = 0.92f
                    buzz()
                }
                MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
                    gb.up?.let { send(it, false) }
                    v.setImageDrawable(normal); v.scaleX = 1f; v.scaleY = 1f
                }
            }
            true
        }
    }

    // ------------------------------------------------------------------ the editor: tap a button, drag it, set its size and opacity, SAVE
    @SuppressLint("ClickableViewAccessibility")
    private fun editTouch(v: ImageView, lp: WindowManager.LayoutParams, gb: GameButton, l: Buttons.Look) {
        var sx = 0; var sy = 0; var tx = 0f; var ty = 0f
        v.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { select(gb.id); sx = lp.x; sy = lp.y; tx = e.rawX; ty = e.rawY }
                MotionEvent.ACTION_MOVE -> {
                    lp.x = max(-lp.width / 2, min(screenW() - lp.width / 2, sx + (e.rawX - tx).toInt()))
                    lp.y = max(-lp.height / 2, min(screenH() - lp.height / 2, sy + (e.rawY - ty).toInt()))
                    wm.updateViewLayout(v, lp); l.x = lp.x; l.y = lp.y
                }
            }
            true
        }
    }

    private fun startEditor() {
        closePanel()
        editing = true; selected = null; editLooks.clear()
        for (gb in Buttons.all) editLooks[gb.id] = Buttons.look(this, gb.id)
        addButtons()
        addToolbar()
        select(Buttons.all.firstOrNull { Buttons.isOn(this, it.id) }?.id)
    }

    private fun endEditor(save: Boolean) {
        if (save) editLooks.forEach { (id, l) -> Buttons.saveLook(this, id, l) }
        editing = false; selected = null; editLooks.clear()
        toolbar?.let { try { wm.removeView(it) } catch (_: Exception) {} }
        toolbar = null; tbTitle = null; tbSize = null; tbAlpha = null; tbSizeTxt = null; tbAlphaTxt = null
        addButtons()
        Toast.makeText(this, if (save) "Buttons saved" else "Changes cancelled", Toast.LENGTH_SHORT).show()
    }

    private fun select(id: String?) {
        selected = id
        buttonViews.forEach { (k, v) -> v.background = frame(k) }
        val gb = Buttons.all.firstOrNull { it.id == id }
        val l = id?.let { editLooks[it] }
        tbTitle?.text = if (gb == null) "✥ EDIT // turn a button on in BUTTONS first" else "✥ EDIT // ${gb.label}"
        if (l != null) {
            tbSize?.progress = l.sizeDp - 32; tbAlpha?.progress = l.alpha - 20
            tbSizeTxt?.text = "${l.sizeDp}dp"; tbAlphaTxt?.text = "${l.alpha}%"
        }
    }

    private fun slider(maxV: Int, onChange: (Int) -> Unit) = SeekBar(this).apply {
        max = maxV
        setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {
            override fun onProgressChanged(s: SeekBar?, p: Int, fromUser: Boolean) { if (fromUser) onChange(p) }
            override fun onStartTrackingTouch(s: SeekBar?) {}
            override fun onStopTrackingTouch(s: SeekBar?) {}
        })
    }

    private fun addToolbar() {
        val box = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; background = neon(BG, CYAN, 6); setPadding(dp(12), dp(8), dp(12), dp(8)) }
        val top = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        tbTitle = tv("EDIT", 13f, AMBER, true).also { top.addView(it, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)) }
        top.addView(chip("RESET", SUB) {
            val id = selected ?: return@chip
            Buttons.resetLook(this, id); editLooks[id] = Buttons.look(this, id); addButtons(); select(id)
        })
        top.addView(View(this), LinearLayout.LayoutParams(dp(6), 1))
        top.addView(chip("CANCEL", RED) { endEditor(false) })
        top.addView(View(this), LinearLayout.LayoutParams(dp(6), 1))
        top.addView(chip("SAVE", GREEN) { endEditor(true) })
        box.addView(top)
        val rowS = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL; setPadding(0, dp(6), 0, 0) }
        rowS.addView(tv("SIZE", 11f, SUB, true), LinearLayout.LayoutParams(dp(70), ViewGroup.LayoutParams.WRAP_CONTENT))
        tbSize = slider(128) { p ->
            val id = selected ?: return@slider; val l = editLooks[id] ?: return@slider
            l.sizeDp = 32 + p; tbSizeTxt?.text = "${l.sizeDp}dp"
            val v = buttonViews[id]; val lp = buttonParams[id]
            if (v != null && lp != null) { lp.width = dp(l.sizeDp); lp.height = dp(l.sizeDp); wm.updateViewLayout(v, lp) }
        }.also { rowS.addView(it, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)) }
        tbSizeTxt = tv("", 11f, TXT).also { rowS.addView(it, LinearLayout.LayoutParams(dp(52), ViewGroup.LayoutParams.WRAP_CONTENT)) }
        box.addView(rowS)
        val rowA = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
        rowA.addView(tv("OPACITY", 11f, SUB, true), LinearLayout.LayoutParams(dp(70), ViewGroup.LayoutParams.WRAP_CONTENT))
        tbAlpha = slider(80) { p ->
            val id = selected ?: return@slider; val l = editLooks[id] ?: return@slider
            l.alpha = 20 + p; tbAlphaTxt?.text = "${l.alpha}%"; buttonViews[id]?.alpha = l.alpha / 100f
        }.also { rowA.addView(it, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f)) }
        tbAlphaTxt = tv("", 11f, TXT).also { rowA.addView(it, LinearLayout.LayoutParams(dp(52), ViewGroup.LayoutParams.WRAP_CONTENT)) }
        box.addView(rowA)
        box.addView(tv("Tap a button to pick it, drag it to move it. Drag this panel by its title to move it.", 10f, SUB))
        val w = min((screenW() * 0.9).toInt(), dp(520))
        val pr = getSharedPreferences("tryoo", Context.MODE_PRIVATE)
        val lp = params(w, WindowManager.LayoutParams.WRAP_CONTENT, pr.getInt("tb_x", (screenW() - w) / 2), pr.getInt("tb_y", dp(6)))
        // drag the editor panel by its title row, anywhere on the screen
        var sx = 0; var sy = 0; var tx = 0f; var ty = 0f
        top.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { sx = lp.x; sy = lp.y; tx = e.rawX; ty = e.rawY }
                MotionEvent.ACTION_MOVE -> {
                    lp.x = max(-w / 2, min(screenW() - w / 2, sx + (e.rawX - tx).toInt()))
                    lp.y = max(0, min(screenH() - dp(40), sy + (e.rawY - ty).toInt()))
                    wm.updateViewLayout(box, lp)
                }
                MotionEvent.ACTION_UP -> pr.edit().putInt("tb_x", lp.x).putInt("tb_y", lp.y).apply()
            }
            true
        }
        wm.addView(box, lp); toolbar = box
    }
}
