# Tryoo Client

An Android app that opens Minecraft Bedrock and puts floating game buttons over it (AIM, RELOAD, INSPECT for the Wolf Corporation addon).

How it talks to the game: the app runs a tiny WebSocket server on the phone (127.0.0.1:19131). In your world (cheats on) type
`/connect 127.0.0.1:19131` once; after that each button makes Minecraft run a command as you, e.g. `wc:btn aim`.

Building: every push to the `tryoo-client` branch builds the APK on GitHub Actions and puts it under
Releases > "Tryoo Client (latest build)".

Adding a button: add a line to `Buttons.all` in `app/src/main/java/com/tryoo/client/Buttons.kt`.
