package com.tryoo.client

import android.app.Activity
import android.content.Intent
import android.graphics.Color
import android.graphics.Typeface
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.Settings
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast

class MainActivity : Activity() {

    private lateinit var state: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val d = resources.displayMetrics.density
        fun px(v: Int) = (v * d).toInt()
        val box = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setPadding(px(20), px(24), px(20), px(24)); setBackgroundColor(0xFF121212.toInt()) }
        fun text(t: String, size: Float = 15f, bold: Boolean = false, color: Int = Color.WHITE) = TextView(this).apply {
            text = t; textSize = size; setTextColor(color); if (bold) typeface = Typeface.DEFAULT_BOLD; setPadding(0, px(6), 0, px(6))
        }
        box.addView(text("Tryoo Client", 26f, true))
        box.addView(text("Floating game buttons for Minecraft Bedrock (Wolf Corporation: AIM, RELOAD, INSPECT).", 14f, color = 0xFFBDBDBD.toInt()))
        state = text("", 14f).also { box.addView(it) }

        box.addView(Button(this).apply {
            text = "1. Allow floating buttons"
            setOnClickListener {
                startActivity(Intent(Settings.ACTION_MANAGE_OVERLAY_PERMISSION, Uri.parse("package:$packageName")))
            }
        })
        box.addView(Button(this).apply {
            text = "2. Allow usage access (buttons only over Minecraft)"
            setOnClickListener { startActivity(Intent(Settings.ACTION_USAGE_ACCESS_SETTINGS)) }
        })
        box.addView(Button(this).apply {
            text = "3. Start and open Minecraft"
            setOnClickListener { startAndPlay() }
        })
        box.addView(Button(this).apply {
            text = "Stop"
            setOnClickListener { stopService(Intent(this@MainActivity, OverlayService::class.java)); refresh() }
        })

        box.addView(text("Once in Minecraft", 17f, true).apply { setPadding(0, px(18), 0, px(4)) })
        box.addView(text(
            "• Settings > General: turn OFF \"Require Encrypted Websockets\" (one time).\n" +
            "• Your world needs cheats ON (Minecraft only allows /connect with cheats).\n" +
            "• In the world, open chat and paste (step 3 copies it for you):\n    ${Buttons.CONNECT}\n  once each time you join. The \"T\" turns green when it's connected.\n" +
            "  Minecraft only lets a player start this link by typing it: a script, command block or another app can't.\n" +
            "• Tap the \"T\" bubble to choose buttons, move them, or change their size.\n" +
            "• The world needs the Wolf Corporation addon v1.4.55 or newer (it has the /wc:btn command).", 14f, color = 0xFFE0E0E0.toInt()))
        box.addView(text("On Xiaomi / Redmi: also allow \"Display pop-up windows while running in background\" for Tryoo Client in its app settings, or the buttons may not show over the game.", 13f, color = 0xFFFFCC80.toInt()))

        setContentView(ScrollView(this).apply { addView(box) })
    }

    override fun onResume() { super.onResume(); refresh() }

    private fun refresh() {
        val overlay = Settings.canDrawOverlays(this)
        state.text = "Floating buttons allowed: " + (if (overlay) "yes" else "NO - tap step 1") +
            "\nOnly over Minecraft: " + (if (hasUsageAccess(this)) "yes" else "no - tap step 2 (until then the buttons show everywhere)") +
            "\nClient: " + (if (OverlayService.running) "running" else "stopped") +
            (if (OverlayService.running) "\nMinecraft: " + (if (OverlayService.connected) "connected" else "not connected yet") else "")
    }

    private fun startAndPlay() {
        if (!Settings.canDrawOverlays(this)) { Toast.makeText(this, "First allow floating buttons (step 1)", Toast.LENGTH_LONG).show(); return }
        if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            requestPermissions(arrayOf(android.Manifest.permission.POST_NOTIFICATIONS), 5)
        }
        val svc = Intent(this, OverlayService::class.java)
        if (Build.VERSION.SDK_INT >= 26) startForegroundService(svc) else startService(svc)
        (getSystemService(CLIPBOARD_SERVICE) as android.content.ClipboardManager).setPrimaryClip(android.content.ClipData.newPlainText("connect", Buttons.CONNECT))
        Toast.makeText(this, "Copied ${Buttons.CONNECT} - paste it in Minecraft chat", Toast.LENGTH_LONG).show()
        val mc = packageManager.getLaunchIntentForPackage(Buttons.MINECRAFT)
        if (mc == null) { Toast.makeText(this, "Minecraft isn't installed", Toast.LENGTH_LONG).show(); refresh(); return }
        startActivity(mc.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
    }
}
