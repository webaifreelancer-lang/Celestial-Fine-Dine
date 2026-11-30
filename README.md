# Sopariwalas website

## Run locally

Open `index.html` in a browser, or start a local server from this folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`. Stop the server with `Ctrl+C`.

## Update cafe content

Edit the `CONFIG` object in `index.html`. Replace all `[PLUG LATER]` values,
confirm opening hours, and replace placeholder schemes.

The menu currently contains 70 item names and prices transcribed from the
owner-provided Google Maps menu photos. Dietary indicators and availability are
left unconfirmed where the photos do not verify them. Use the "Menu Admin"
control to update items; edits are saved locally in the browser. Replace local
menu storage with a secure backend before public production use.

The website is self-contained. Images are demo Unsplash placeholders; replace
the CSS image variables or `CONFIG` image fields in `index.html` before launch.

