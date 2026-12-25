# #PriyasWin

Wedding invitation for Shanmu & Aswin — 24 & 25 February 2027, Gobichettipalayam, and 7 March 2027, Trichy.

Live at https://aswinram007.github.io/priyaswin/

## What to edit

| What | Where |
|---|---|
| Names, intro line, events, times, venues, map links, stream links, contacts, RSVP choices | `js/config.js` |
| Menus | `js/menus.js` |
| Music | `assets/audio/theme.mp3` |
| Pictures | `assets/img/` |

A stream link goes live on the page as soon as its `url` changes from `null` to a YouTube link.
To drop the "Any Questions?" section, set `contacts.enabled` to `false`.

## RSVP and wishes

Responses go to a Google Sheet through a small Google Apps Script (`apps-script/Code.gs`).
Until `backendUrl` in `js/config.js` holds the script's web app URL, the page runs in preview mode and saves nothing.

One-time setup:

1. Open the RSVP Google Sheet → **Extensions → Apps Script**.
2. Delete what's in `Code.gs`, paste in the contents of `apps-script/Code.gs`, and save.
3. **Deploy → New deployment** → gear icon → **Web app**.
   Description: `RSVP`. Execute as: **Me**. Who has access: **Anyone**. → **Deploy**.
4. Google asks for permission: **Authorize access** → pick your account → **Advanced** → **Go to (project name) (unsafe)** → **Allow**.
   (The "unsafe" warning appears for every personal script that Google hasn't reviewed; this one only touches this sheet.)
5. Copy the **Web app URL** (ends in `/exec`) and paste it into `backendUrl` in `js/config.js`.

After editing `Code.gs` later, use **Deploy → Manage deployments → pencil → Version: New version → Deploy**, so the URL stays the same.

Moderating wishes: type anything in a row's **Hide wish** cell, or delete the row. The site updates within about 20 seconds.
