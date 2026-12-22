# Palien Server

Host your own community server for the game **Palien**. Your server appears in the in-game **Server List**, with the name, password and player limit you choose.

> This repository contains only the server program. It does not include the game itself.

## Quick start (Windows)

1. Download [**palien-server-windows.zip**](https://github.com/paliengame/palien-server/releases/latest/download/palien-server-windows.zip) and extract it to a folder. Nothing else needs to be installed.
2. Double-click **`start-server.bat`**. The first time, it asks for the server name, player limit, port, welcome message and password.
3. **At home, you are done.** The server opens TCP port 7777 on your router by itself (UPnP), keeps it open while it runs and closes it when you stop it. If your router does not allow this, the window tells you what to do.
   **Rented server (VPS):** allow TCP port 7777 in your provider's firewall panel, if it has one.

Once your server can be reached from the internet, it shows up in the list by itself within about a minute. The server window tells you if something is in the way.

## Quick start (Linux)

Requires [Node.js](https://nodejs.org) 20 or newer.

```sh
git clone https://github.com/paliengame/palien-server.git
cd palien-server
sh start-server.sh
```

Add `--no-prompt` to start without questions, for example from a service.

## How players join

- In the game: **Multiplayer → Server List**, then pick your server.
- Or type your address at the bottom of the Multiplayer screen, for example `203.0.113.10`. Add the port if it is not 7777: `203.0.113.10:7778`.

## Make yourself admin

1. Start the server. The window shows a line like `/admin K7QM-4XPZ`.
2. Join your server in the game, open the chat with **Enter** and type that line.

That's it. The code works once and only you can see it. You stay admin after a restart or a name change.

- **Make a friend admin:** type `admin PlayerName` in the server window. They must have joined your server at least once.
- **Take it back:** `unadmin PlayerName`.
- **Lost the code?** Type `admin` in the server window to get a new one.

Admin commands in the game chat (type `/help` for the full list):

| Command | What it does |
| --- | --- |
| `/announce <message>` | Write to everyone's chat in the server's name |
| `/kick <player>`, `/ban <player>`, `/unban <player>` | Moderation. Also in the menu that opens with **F** next to a player |
| `/tp <player>`, `/tp hell` | Teleport to a player or a world |
| `/spawn <creature> [amount]`, `/meteor [level]` | Start an event for everyone nearby |
| `/give <item> [amount]`, `/money <amount>`, `/level <level>`, `/heal`, `/god` | Change your own character |

Admin rights count only on your server. **Admins cannot give Gold** or anything sold for Gold (VIP items, Auto Hunt, Angel Wings). Those can only be bought on Steam.

## Player data

Every character on your server is one file on **your** computer:

```
players/
  traveler5295.json
  nova.json
```

- Nothing is lost when the server or the computer is turned off. Players continue where they left off when you start it again.
- A copy is made in `backups/` every day, and the last 7 days are kept.
- **Do not delete the `players` folder.** Take it with you when you move the server to another machine.
- `server-identity.key` in the same folder is your server's permanent identity. Thanks to it, players keep their characters even when your IP address changes. Never share this file.
- `_market.json` holds the player market: listings and mail waiting for players.
- To restore a backup: stop the server, copy the files from `backups/<date>/` into `players/`, start the server.
- Stop the server before editing a file by hand.
- **Gold cannot be edited.** Gold and items bought with Gold belong to the player's Steam account and are not stored on servers. If you write them into a player file, the server removes them and the game ignores them. In-game money (`$`) can be edited. Timed items such as Angel Wings can never last longer than their normal time.

Characters belong to one server. In the Steam version, the key to a character is kept in the player's Steam Cloud, so it follows them to any computer. In the browser version it is stored in the browser, and players can move it with **Copy my profile code** in the profile menu.

## Settings

Edit `settings.json` and restart the server. Delete the file to answer the questions again.

| Setting | Meaning |
| --- | --- |
| `serverName` | Name shown in the server list |
| `maxPlayers` | Player limit, 1 to 200 |
| `port` | TCP port, 7777 by default |
| `welcomeMessage` | Shown in the chat when someone joins |
| `password` | Leave empty for a public server |
| `showInServerList` | `false` hides the server from the in-game list |
| `openRouterPort` | `false` stops the server from opening the port on your home router |
| `autoUpdate` | `false` turns off automatic updates at start |

## Commands

Type these in the server window:

| Command | What it does |
| --- | --- |
| `players` | Who is online |
| `say <message>` | Write to everyone's chat |
| `kick <player>` | Remove a player |
| `ban <player>` / `unban <player>` | Block a player, or lift the ban |
| `admin <player>` / `unadmin <player>` | Give or take admin rights. `admin` alone lists the admins and shows a code for you |
| `transfer <old> > <new>` | Move a character to another registration, for players who lost their browser data |
| `backup` | Back up the player files now |
| `address` | Show the address again |
| `stop` | Save and shut down |

## Updating

**The server updates itself.** Close the window and open `start-server.bat` again: if a new version is out, it is downloaded and installed before the server starts. The window also tells you when a new version appears while the server is running. Your settings, players and backups are never touched.

- Every update is signed. The server only installs files with the correct signature, checks that they run on your computer first and keeps the old program as `palien-server.old.mjs`.
- No internet, or something went wrong? The version you have starts as usual.
- To update by hand instead, set `autoUpdate` to `false`, download the new version and copy its files over the old ones.
- **Versions 1.2.1 and older cannot update themselves yet.** Download version 1.3.0 once; from then on it is automatic.

## Troubleshooting

**Nobody can connect, or the server is not in the list.** Type `address` in the server window: it shows whether the port could be opened on your router. If not, turn on **UPnP** on your router's page and restart the server, or forward TCP 7777 to your computer by hand. Also check the Windows Firewall and your provider's firewall. Some home internet connections share one public IP between customers (CGNAT); ask your provider for a public IP or use a VPS.

**My friends can join, but I cannot.** Most home routers do not let you use your public address from inside your home. Type the second address from the server window, for example `192.168.1.100`. From game version 0.4.2 on, joining from the Server List works at home too.

**"The official server list is offline".** This is not caused by your server or your port. Players can join by address, and your server is listed by itself once the list is back.

**"Port 7777 is already in use".** The server is already running in another window, or another program uses the port. Change `port` in `settings.json`.

**Players see "game version" errors.** Download the latest release of the server.

## Good to know

- The server relays messages and stores characters. Monsters are simulated by one of the players in each world, so it cannot fully prevent cheating. Use `ban` when needed.
- When listed, your server's name, welcome message, address, player count and player limit are public.
