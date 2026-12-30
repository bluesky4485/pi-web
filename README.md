# Pi Web

[中文文档](./docs/README.zh-CN.md) | [繁體中文](./docs/README.zh-TW.md) | [日本語](./docs/README.ja.md) | [Русский](./docs/README.ru.md)

Local browser UI for the [pi coding agent](https://github.com/earendil-works/pi). Pi Web uses the same local configuration and session files as pi, so you can browse and resume conversations, run agent turns, configure models and resources, and inspect project files from a browser.

**This repository is the `pi-web-remote` fork**, published as **`@hzrshz/pi-web-remote`** and installed as the **`pi-web-remote`** command. It keeps what upstream [agegr/pi-web](https://github.com/agegr/pi-web) does and adds two things: one-command remote access through a Cloudflare quick tunnel or your Tailscale address ([Remote access](#remote-access)), and per-platform portable bundles that carry their own Node.js runtime ([Portable bundle](#portable-bundle-offline-install)).

<a href="https://agegr.github.io/pi-web/"><img src="https://raw.githubusercontent.com/agegr/pi-web/main/docs/website.svg" height="56" alt="Pi Web website: agegr.github.io/pi-web"></a>

**[Try the interactive demo →](https://agegr.github.io/pi-web/)** The real Pi Web UI runs entirely in your browser, with sample sessions, files and models. There is nothing to install; replies are pre-written and no model is called.

![Pi Web displaying a pi session with structured Markdown, tool calls, and project navigation](https://raw.githubusercontent.com/agegr/pi-web/main/docs/screenshot2.png)

## Features

- **Session workspace**: browse, resume, rename, export, and delete conversations grouped by project, with running state, context usage, cost, and compaction details.
- **Two ways to branch**: **New session** creates an independent session file from an earlier message; **Edit from here** creates a branch inside the current session.
- **Reference another session**: type `#` in the composer, choose a conversation, and include its bounded transcript as historical context in your message.
- **Project file tools**: browse and upload files, inspect Git diffs, and preview source, Markdown, images, audio, PDFs, and DOCX files with automatic refresh.
- **Git worktrees**: switch checkouts from the sidebar while keeping sessions from the same repository grouped together.
- **Web-based configuration**: manage provider login and API keys, models, model tests, plugin packages, and skills without leaving Pi Web.
- **One-command remote access**: `--remote` puts the UI behind a public HTTPS tunnel or your tailnet and prints a QR code to scan from a phone.
- **English, Simplified Chinese, Traditional Chinese, Korean, Russian, Arabic, and French UI**: Pi Web follows the browser language initially. Change it under Settings → General → Language.

## Quick Start

### Desktop App

| | Download | Requires |
| --- | --- | --- |
| **Mac** | [Apple silicon](https://github.com/agegr/pi-web/releases/latest/download/Pi-Web-macos-arm64.zip) · [Intel](https://github.com/agegr/pi-web/releases/latest/download/Pi-Web-macos-x64.zip) | macOS 13.5 or later |
| **Windows** | [x64](https://github.com/agegr/pi-web/releases/latest/download/Pi-Web-windows-x64.zip) · [Arm64](https://github.com/agegr/pi-web/releases/latest/download/Pi-Web-windows-arm64.zip) | Windows 10 or 11 |

- **Mac**: open the zip, drag **Pi Web** into Applications and open it. The first time, click **Open Anyway** in System Settings → Privacy & Security. See [Pi Web for Mac](./docs/macos-app.md).
- **Windows**: extract the zip to a folder you keep (not Program Files) and run **Pi Web.exe**. If SmartScreen says "Windows protected your PC", click **More info**, then **Run anyway**, once. See [Pi Web for Windows](./docs/windows-app.md).

### From npm

Pi Web requires Node.js 22.19.0 or newer. Check your version with `node --version`, then run:

```bash
npx @hzrshz/pi-web-remote@latest
```

If no browser opens, go to [http://127.0.0.1:30141](http://127.0.0.1:30141).

To install the `pi-web-remote` command globally:

```bash
npm install -g @hzrshz/pi-web-remote@latest
pi-web-remote
```

Commands:

```bash
pi-web-remote version          # print the installed version
pi-web-remote status           # list running servers
pi-web-remote stop [--port N]  # stop a running server
pi-web-remote open [--port N]  # open a running server in the browser
pi-web-remote update [--check] # update a global npm install
```

To update, run `pi-web-remote stop`, then `pi-web-remote update` (or run the same install command again). To uninstall, run `npm uninstall -g @hzrshz/pi-web-remote`.

`pi-web-remote update` updates a global npm install of this package only. It never installs anything under another name, so the upstream `@agegr/pi-web` package stays untouched.

To switch to the upstream distribution (`@agegr/pi-web` / `pi-web`), install it separately; the two commands and run records do not share names.

### Portable bundle (offline install)

Every [release](https://github.com/bluesky4485/pi-web/releases) also ships one self-contained bundle per platform. Each carries its own verified Node.js runtime and its production dependencies, so the machine it is copied to needs neither Node.js nor internet access:

| Bundle | Runs on |
| --- | --- |
| `pi-web-remote-v<version>-linux-x64.tar.gz` | Linux x86-64 |
| `pi-web-remote-v<version>-linux-arm64.tar.gz` | Linux arm64 |
| `pi-web-remote-v<version>-mac-arm64.tar.gz` | Apple Silicon macOS |
| `pi-web-remote-v<version>-win-x64.zip` | Windows x64 |

Unpack it anywhere and run the launcher in that folder — `./pi-web-remote`, or `pi-web-remote.cmd` on Windows. Nothing is written to the system, and the launcher always uses the bundled runtime instead of whatever Node.js the machine happens to have:

```bash
tar -xzf pi-web-remote-v2.0.0-linux-x64.tar.gz
cd pi-web-remote-v2.0.0-linux-x64
./pi-web-remote --remote
```

A bundle runs only on the platform it was packed for, because its `node_modules` holds platform-specific native binaries. Use the matching bundle, or install from npm. To update a bundle, unpack the new release over a folder of the same name — sessions, settings and API keys live in pi's own agent directory (`~/.pi/agent`), which the pi CLI uses too, so they outlive any folder.

## Configuration

Options of the `pi-web-remote` command. A command-line option overrides its environment variable. Either `--no-open` or `PI_WEB_NO_OPEN=1` disables automatic browser opening. Run `pi-web-remote --help` (or `-h`) to print startup options and exit without starting the server. Unknown options exit with an error.

| Option or environment variable | Purpose | Default |
| --- | --- | --- |
| `--help`, `-h` | Print startup options and exit | — |
| `--port <port>`, `-p <port>`, or `PORT` | Server port | `30141` |
| `--hostname <host>`, `-H <host>`, or `PI_WEB_HOSTNAME` | Bind hostname | `127.0.0.1` |
| `--remote[=mode]` | Expose Pi Web remotely: `cloudflare` (default), `tailscale`, or `both`. See [Remote access](#remote-access). | Off |
| `--no-open` or `PI_WEB_NO_OPEN=1` | Do not open a browser automatically | Browser opens |
| `PI_WEB_APP_NAME` | PWA manifest `name` and `short_name`; surrounding whitespace is trimmed, empty values use the default | `pi-web-remote` |
| `PI_WEB_SKIP_VERSION_CHECK=1` | Disable Pi Web update checks | Unset |
| `PI_WEB_ALLOWED_HOSTS` | Additional exact proxy or custom hostnames, comma-separated | Unset |
| `PI_WEB_FRAME_ANCESTORS` | Origins allowed to embed Pi Web in an iframe, comma-separated | Same origin only |
| `PI_WEB_WORKTREE_BASE_SUFFIX` | Suffix of the folder new worktrees are created in | `-worktrees` |
| `PI_WEB_PASSWORD` | Enable browser password login; API clients may use Basic Auth with username `pi` | Authentication disabled |
| `PI_WEB_IDLE_TIMEOUT_MS` | Session idle timeout in milliseconds, up to `2147483647`; `0` disables idle shutdown; invalid or out-of-range values use the default | `600000` (10 min) |
| `PI_WEB_SHUTDOWN_DEADLINE_MS` | How long extensions get to handle `session_shutdown` before a closing session is disposed anyway, in milliseconds up to `2147483647`; `0`, invalid or out-of-range values use the default | `5000` (5 s) |
| `PI_CODEMODE_MAX_WORKERS` | Codemode scripts running at once, across all sessions; each may use up to 256 MB | `8` |

Set `PI_WEB_APP_NAME` before starting the server (for example, `PI_WEB_APP_NAME='Work Pi' pi-web-remote`). After changing it, restart the server to serve the new manifest; no rebuild is required. Updates to the name of an already installed PWA are managed by the browser and are not guaranteed to appear immediately. This does not change the page title or icons.

For example:

```bash
pi-web-remote --help
pi-web-remote -p 8080 -H 0.0.0.0 --no-open
PI_WEB_APP_NAME='Work Pi' pi-web-remote
```

## Remote Access

`--remote` exposes Pi Web outside this machine without you configuring a tunnel. Pi Web starts the tunnel itself, makes a password mandatory, and prints the address with a QR code to scan from a phone:

```bash
pi-web-remote --remote
```

```text
[pi-web-remote] Remote access enabled:
  https://a-random-hostname.trycloudflare.com

  Scan to open: https://a-random-hostname.trycloudflare.com
  <a QR code of that address>

  Password (log in with this on remote devices): 2db7e02e4e3ff9ec
```

| Option | What it does | Requires |
| --- | --- | --- |
| `--remote` or `--remote=cloudflare` | Keeps Pi Web bound to `127.0.0.1` and puts a Cloudflare quick tunnel in front of it, so nothing on your network is opened. The `*.trycloudflare.com` host the tunnel gets is added to `PI_WEB_ALLOWED_HOSTS` for you. | `cloudflared` installed |
| `--remote=tailscale` | Binds Pi Web to this machine's Tailscale address (`100.x.y.z`), so only devices on your tailnet can reach it. No third party sees the traffic. | Tailscale connected |
| `--remote=both` | Binds the Tailscale address **and** tunnels that through cloudflared, so both addresses work at once. | both of the above |

An invalid mode fails before anything starts: `Invalid --remote value "…". Use: cloudflare (default), tailscale, or both.`

What changes about the server itself:

- **A password becomes mandatory.** If `PI_WEB_PASSWORD` is unset, Pi Web generates a random one and prints it once, in the block above. Set it yourself if you want to choose it, or to reuse the same one across restarts: `PI_WEB_PASSWORD='a-long-random-password' pi-web-remote --remote`.
- **The tunnel owns the process.** If `cloudflared` dies, its URL is dead, so Pi Web stops too; stopping Pi Web stops the tunnel.
- **API clients authenticate with Basic Auth**, username `pi`, password `PI_WEB_PASSWORD`.
- **Quick tunnels are ephemeral.** Each start gets a new random `trycloudflare.com` hostname, and free quick tunnels are rate-limited with no uptime guarantee. For a stable hostname, run a named Cloudflare Tunnel (or any reverse proxy) yourself and start Pi Web with `--hostname` and `PI_WEB_PASSWORD` instead.

### Installing cloudflared

Pi Web never bundles `cloudflared`: it only spawns the CLI you installed. `--remote` exits with an error when the command is not on `PATH`. Verify any install below with `cloudflared --version`; the full package list is on [Cloudflare Tunnel downloads](https://developers.cloudflare.com/tunnel/downloads/).

**macOS** (Apple Silicon or Intel):

```bash
brew install cloudflared
```

**Windows** — either package manager puts `cloudflared` on `PATH`:

```powershell
winget install --id Cloudflare.cloudflared
choco install cloudflared
```

**Debian and Ubuntu** — the official apt repository, which keeps the client updated:

```bash
sudo mkdir -p --mode=0755 /usr/share/keyrings
curl -fsSL https://pkg.cloudflare.com/cloudflare-main.gpg \
  | sudo tee /usr/share/keyrings/cloudflare-main.gpg >/dev/null
echo 'deb [signed-by=/usr/share/keyrings/cloudflare-main.gpg] https://pkg.cloudflare.com/cloudflared any main' \
  | sudo tee /etc/apt/sources.list.d/cloudflared.list
sudo apt-get update && sudo apt-get install cloudflared
```

**Fedora, RHEL, CentOS and Stream** — the official yum/dnf repository:

```bash
curl -fsSL https://pkg.cloudflare.com/cloudflared.repo \
  | sudo tee /etc/yum.repos.d/cloudflared.repo
sudo dnf install cloudflared
```

**Any Linux, no repository** — download the standalone binary, make it executable, and put it somewhere on `PATH`:

```bash
# x86-64; use cloudflared-linux-arm64 on arm64 (including Raspberry Pi OS 64-bit)
curl -L --output cloudflared \
  https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64
chmod +x cloudflared && sudo mv cloudflared /usr/local/bin/
```

The same release page also carries `.deb` (`cloudflared-linux-amd64.deb`, `cloudflared-linux-arm64.deb`) and `.rpm` (`cloudflared-linux-x86_64.rpm`, `cloudflared-linux-aarch64.rpm`) files for a one-off `dpkg -i` / `rpm -ivh` install.

**Tailscale** needs no separate step for `--remote=tailscale` beyond a connected client: the option reads the address from `tailscale ip -4` and fails with `--remote=tailscale requires Tailscale to be connected` when it is not. See [tailscale.com/download](https://tailscale.com/download) if it is not installed.

### Exposing it manually instead

Anyone who can reach Pi Web can run commands on your computer through the agent. In the desktop app, choose **Allow Access from Other Devices** in its menu and set a password. From npm, bind to a non-loopback address only with a long random password, and only on a network you trust:

```bash
PI_WEB_PASSWORD='a-long-random-password' pi-web-remote --hostname 0.0.0.0
```

The password does not encrypt the connection. Over the internet, use the desktop app's **Phone Access from Anywhere** (beta; [Mac](./docs/macos-app.md#phone-access-from-anywhere), [Windows](./docs/windows-app.md#phone-access-from-anywhere)), HTTPS through a reverse proxy, or a VPN; add the proxy's hostname to `PI_WEB_ALLOWED_HOSTS`.

In a browser without shared workers (some on Android), many open chats, terminals or previews over plain HTTP make requests wait; see [Serving Pi Web over HTTP/2](./docs/http2.md).

### Docker

Each release publishes an image to `ghcr.io/agegr/pi-web`. See [Running Pi Web in Docker](./docs/docker.md).

### HTTP Proxy

Model requests go through the proxy in `HTTP_PROXY`, `HTTPS_PROXY` and `NO_PROXY`.

On macOS or Linux:

```bash
HTTP_PROXY=http://127.0.0.1:7890 \
HTTPS_PROXY=http://127.0.0.1:7890 \
NO_PROXY=localhost,127.0.0.1 \
npx @hzrshz/pi-web-remote@latest
```

On Windows PowerShell:

```powershell
$env:HTTP_PROXY = "http://127.0.0.1:7890"
$env:HTTPS_PROXY = "http://127.0.0.1:7890"
$env:NO_PROXY = "localhost,127.0.0.1"
npx @hzrshz/pi-web-remote@latest
```

## Notes

- **Shared with pi**: Pi Web uses pi's `~/.pi/agent` (or `PI_CODING_AGENT_DIR`), so sessions, models, settings and sign-ins are the same in both. To share sessions, run Pi Web where pi runs: the same machine, container or WSL.
- **File access**: the file browser shows only the project folders Pi Web knows about, not the whole disk.
- **Git worktrees**: see [Worktrees in Pi Web](./docs/worktrees.md).
- **Web cards for extensions**: a pi extension can draw its tool calls and commands as cards in the chat or a side tab, and keeps its TUI in the pi CLI. Try the two examples, then start a new session; it tells you what to run:

  ```bash
  pi install npm:@agegr/pi-ask-user
  pi install npm:@agegr/pi-tic-tac-toe
  ```

  `/ask-user-demo` has the agent ask you multiple-choice questions in a card; `/tic-tac-toe` opens a board you play against the agent. Writing your own: [Integration Hooks](./docs/integrations.md#web-cards-for-extension-tools-and-commands).
- **pi plugins**: plugins written for the pi CLI work as they are. How to install them, where they show up, and what differs from the terminal: [Using pi Plugins in Pi Web](./docs/extensions.md).
- **Integration hooks**: apps that embed Pi Web can replace the session row's context menu, and server-side pi extensions can keep a session from idle shutdown; see [Integration Hooks](./docs/integrations.md).

The registry key keeps upstream's `@agegr/pi-web` spelling on purpose: it is a
protocol identifier shared with extensions written for upstream, not this
package's name. Renaming it would break those extensions.

## Development

```bash
npm install
npm run dev
```

The development server runs at [http://127.0.0.1:30141](http://127.0.0.1:30141). Run the common checks with:

```bash
npm test
node_modules/.bin/tsc --noEmit
npm run lint
```

`npm run build` replaces the production build in `.next/`. Do not run it in a checkout whose `npm start` server is running.

Before starting on a feature, read [Contributing](./CONTRIBUTING.md) for what is in scope and the pull request checklist.

Contributor guides: [Internationalization](./docs/i18n.md) and [Release process](./docs/release.md).

## Repository Layout

```text
app/             Next.js UI and API routes
components/      React UI components
hooks/           Client state and interaction hooks
lib/             Session, agent, model, file, Git, and security logic
public/          Static assets and PWA files
bin/             npm CLI entrypoint and launch option parsing
scripts/         Portable bundle build and check scripts
packaging/       Desktop apps for macOS and Windows (built by upstream)
docs/            Focused user and contributor guides
demo/            Static browser demo published to GitHub Pages (see demo/README.md)
```

See [AGENTS.md](./AGENTS.md) for the development notes and the topic notes in `docs/agents/`.

## License

[MIT](./LICENSE)
