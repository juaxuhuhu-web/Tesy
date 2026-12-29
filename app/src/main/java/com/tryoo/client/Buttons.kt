package com.tryoo.client

import android.content.Context

/**
 * The game buttons. Pictures: TaCZ Bedrock's touch-button sprites (normal + pressed), from the TaCZ Bedrock Android
 * LeviLauncher pack (GPL-3.0, see NOTICE). [down] is sent to Minecraft when you press, [up] (if any) when you let go.
 */
data class GameButton(
    val id: String, val label: String, val about: String,
    val down: String, val up: String?, val icon: Int, val iconPressed: Int,
    /** shown all the time (not only while a gun is in your hand) */
    val always: Boolean = false
)

object Buttons {
    const val PORT = 19131
    const val MINECRAFT = "com.mojang.minecraftpe"
    const val CONNECT = "/connect 127.0.0.1:$PORT"

    val all = listOf(
        GameButton("aim", "AIM", "Tap: aim in / out (like crouching)", "wc:btn aim", null, R.drawable.tb_aim, R.drawable.tb_aim_p),
        GameButton("fire", "FIRE", "Hold: shoot (automatic guns keep firing)", "wc:btn fire", "wc:btn fire_up", R.drawable.tb_fire, R.drawable.tb_fire_p),
        GameButton("reload", "RELOAD", "Tap: reload", "wc:btn reload", null, R.drawable.tb_reload, R.drawable.tb_reload_p),
        GameButton("inspect", "INSPECT", "Tap: inspect the gun", "wc:btn inspect", null, R.drawable.tb_inspect, R.drawable.tb_inspect_p),
        GameButton("refit", "ATTACHMENTS", "Tap: open the attachment screen", "wc:btn refit", null, R.drawable.tb_attachments, R.drawable.tb_attachments_p),
        GameButton("mode", "FIRE MODE", "Tap: next fire mode (auto / semi / burst)", "wc:btn mode", null, R.drawable.tb_switch, R.drawable.tb_switch_p),
        GameButton("melee", "MELEE", "Tap: hit with the gun (rifles, TaCZ's melee)", "wc:btn melee", null, R.drawable.tb_melee, R.drawable.tb_melee_p),
        GameButton("prone", "PRONE", "Tap: lie down / get up", "wc:btn prone", null, R.drawable.tb_prone, R.drawable.tb_prone_p),
        GameButton("sight", "SIGHT", "Tap: next zoom / the scope's other sight (TaCZ's zoom key)", "wc:btn sight", null, R.drawable.tb_sight, R.drawable.tb_sight_p),
        GameButton("drop", "Q DROP", "Tap: drop one of what's in your hand (always on screen)", "wc:btn drop", null, R.drawable.tb_drop, R.drawable.tb_drop_p, always = true),
    )

    private fun prefs(c: Context) = c.getSharedPreferences("tryoo", Context.MODE_PRIVATE)

    fun isOn(c: Context, id: String) = prefs(c).getBoolean("on_$id", true)
    fun setOn(c: Context, id: String, on: Boolean) = prefs(c).edit().putBoolean("on_$id", on).apply()

    /** one button's saved look: position in pixels from the top-left (-1 = not placed yet), size in dp, opacity 20..100 % */
    data class Look(var x: Int, var y: Int, var sizeDp: Int, var alpha: Int)

    fun look(c: Context, id: String): Look {
        val p = prefs(c)
        return Look(p.getInt("x_$id", -1), p.getInt("y_$id", -1), p.getInt("size_$id", p.getInt("size_dp", 64)), p.getInt("alpha_$id", 100))
    }

    fun saveLook(c: Context, id: String, l: Look) =
        prefs(c).edit().putInt("x_$id", l.x).putInt("y_$id", l.y).putInt("size_$id", l.sizeDp).putInt("alpha_$id", l.alpha).apply()

    fun resetLook(c: Context, id: String) =
        prefs(c).edit().remove("x_$id").remove("y_$id").remove("size_$id").remove("alpha_$id").apply()
}
