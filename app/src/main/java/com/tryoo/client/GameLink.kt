package com.tryoo.client

import org.java_websocket.WebSocket
import org.java_websocket.handshake.ClientHandshake
import org.java_websocket.server.WebSocketServer
import org.json.JSONObject
import java.net.InetSocketAddress
import java.util.UUID
import java.util.concurrent.CopyOnWriteArraySet

/**
 * The link to Minecraft. Minecraft Bedrock connects to this little WebSocket server when you type
 * /connect 127.0.0.1:19131 in a world (cheats on). After that, each button sends Minecraft a
 * "commandRequest", which the game runs as you - e.g. "wc:btn aim" (Wolf Corporation's command).
 * It only listens on 127.0.0.1, so nothing outside the phone can reach it.
 */
class GameLink(port: Int, private val onChange: (Boolean) -> Unit) :
    WebSocketServer(InetSocketAddress("127.0.0.1", port)) {

    private val games = CopyOnWriteArraySet<WebSocket>()

    val connected: Boolean get() = games.isNotEmpty()

    init {
        isReuseAddr = true
        connectionLostTimeout = 0          // Minecraft doesn't answer pings
        isTcpNoDelay = true                // each button press goes out at once (no waiting to bundle small packets)
    }

    override fun onOpen(conn: WebSocket, handshake: ClientHandshake) {
        games.add(conn); onChange(true)
    }

    override fun onClose(conn: WebSocket, code: Int, reason: String?, remote: Boolean) {
        games.remove(conn); onChange(connected)
    }

    override fun onMessage(conn: WebSocket, message: String) { /* command results: not needed */ }

    override fun onError(conn: WebSocket?, ex: Exception) {
        if (conn != null) { games.remove(conn); onChange(connected) }
    }

    override fun onStart() {}

    /** Runs a command in the game as the player, e.g. "wc:btn reload". false = Minecraft isn't connected. */
    fun runCommand(commandLine: String): Boolean {
        if (games.isEmpty()) return false
        val msg = JSONObject()
            .put("header", JSONObject()
                .put("version", 1)
                .put("requestId", UUID.randomUUID().toString())
                .put("messageType", "commandRequest")
                .put("messagePurpose", "commandRequest"))
            .put("body", JSONObject()
                .put("version", 1)
                .put("commandLine", commandLine)
                .put("origin", JSONObject().put("type", "player")))
            .toString()
        var sent = false
        for (g in games) {
            try { g.send(msg); sent = true } catch (_: Exception) { games.remove(g) }
        }
        return sent
    }
}
