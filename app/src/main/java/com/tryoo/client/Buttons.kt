package com.tryoo.client

import android.content.Context

/** The game buttons. Each one runs one command in Minecraft. Add more here (Wolf Corporation's /wc:btn takes aim, reload, inspect). */
data class GameButton(val id: String, val label: String, val command: String, val icon: Int)

object Buttons {
    const val PORT = 19131
    const val MINECRAFT = "com.mojang.minecraftpe"
    const val CONNECT = "/connect 127.0.0.1:$PORT"
    val all = listOf(
        GameButton("aim", "AIM", "wc:btn aim", R.drawable.btn_aim),
        GameButton("reload", "RELOAD", "wc:btn reload", R.drawable.btn_reload),
        GameButton("inspect", "INSPECT", "wc:btn inspect", R.drawable.btn_inspect),
    )

    private fun prefs(c: Context) = c.getSharedPreferences("tryoo", Context.MODE_PRIVATE)

    fun isOn(c: Context, id: String) = prefs(c).getBoolean("on_$id", true)
    fun setOn(c: Context, id: String, on: Boolean) = prefs(c).edit().putBoolean("on_$id", on).apply()

    /** saved position (pixels from the top-left); -1 = not placed yet */
    fun x(c: Context, id: String) = prefs(c).getInt("x_$id", -1)
    fun y(c: Context, id: String) = prefs(c).getInt("y_$id", -1)
    fun setPos(c: Context, id: String, x: Int, y: Int) = prefs(c).edit().putInt("x_$id", x).putInt("y_$id", y).apply()

    fun size(c: Context) = prefs(c).getInt("size_dp", 64)
    fun setSize(c: Context, dp: Int) = prefs(c).edit().putInt("size_dp", dp).apply()
}
