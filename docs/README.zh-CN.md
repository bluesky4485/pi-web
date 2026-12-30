# Pi Web

[English](../README.md) | [繁體中文](./README.zh-TW.md) | [日本語](./README.ja.md) | [Русский](./README.ru.md)

[pi 编程智能体](https://github.com/earendil-works/pi)的本地浏览器界面。Pi Web 与 pi 共用本机配置和会话文件，可在浏览器中查找和继续对话、运行智能体、配置模型与资源，并查看项目文件。

**本仓库是 `pi-web-remote` 分支**，npm 包名为 **`@hzrshz/pi-web-remote`**，安装后的命令是 **`pi-web-remote`**。它在上游 [agegr/pi-web](https://github.com/agegr/pi-web) 的基础上增加两件事：一条命令的远程访问（`--remote`，走 Cloudflare 快速隧道或你的 Tailscale 地址，见[远程访问](#远程访问)），以及自带 Node.js 运行时的各平台便携压缩包（见[便携压缩包](#便携压缩包离线安装)）。

**[在线体验演示 →](https://agegr.github.io/pi-web/)**：真实的 Pi Web 界面直接在浏览器里运行，带有示例会话、文件和模型。无需安装；回复都是预设内容，不会调用任何模型。
<a href="https://agegr.github.io/pi-web/"><img src="https://raw.githubusercontent.com/agegr/pi-web/main/docs/website.svg" height="56" alt="Pi Web website: agegr.github.io/pi-web"></a>
中文微信群：请查看 [GitHub Discussions 帖子](https://github.com/agegr/pi-web/discussions/271)。

![Pi Web 展示包含结构化 Markdown、工具调用和项目导航的 pi 会话](https://raw.githubusercontent.com/agegr/pi-web/main/docs/screenshot2.png)

## 功能

- **会话工作区**：按项目查找、继续、重命名、导出和删除对话，并查看运行状态、上下文占用、花费和压缩信息。
- **两种分支方式**：**新会话**会从较早的消息创建独立会话文件；**从此处编辑**会在当前会话内创建分支。
- **引用其他会话**：在输入框输入 `#`，选一个对话，就能把它的（有长度上限的）记录作为历史上下文带进你的消息。
- **项目文件工具**：浏览和上传文件、查看 Git Diff，并预览源码、Markdown、图片、音频、PDF 和 DOCX；文件变化后会自动刷新。
- **Git worktree**：从侧边栏切换 checkout，同时把同一仓库不同 worktree 的会话归在一起。
- **网页配置**：无需离开 Pi Web，即可管理 Provider 登录和 API Key、模型、模型测试、插件包及技能。
- **一条命令远程访问**：`--remote` 把界面放到公网隧道或 tailnet 后面，并打印可用手机扫码的二维码。
- **英文、简体中文、繁体中文、韩文、俄文、阿拉伯文和法文界面**：Pi Web 首次打开时跟随浏览器语言，也可在「设置 → 常规 → 语言」中切换语言。
## 快速开始

### 桌面版

| | 下载 | 系统要求 |
| --- | --- | --- |
| **Mac** | [Apple 芯片](https://github.com/agegr/pi-web/releases/latest/download/Pi-Web-macos-arm64.zip) · [Intel](https://github.com/agegr/pi-web/releases/latest/download/Pi-Web-macos-x64.zip) | macOS 13.5 或更高 |
| **Windows** | [x64](https://github.com/agegr/pi-web/releases/latest/download/Pi-Web-windows-x64.zip) · [Arm64](https://github.com/agegr/pi-web/releases/latest/download/Pi-Web-windows-arm64.zip) | Windows 10 或 11 |

- **Mac**：打开 zip，把 **Pi Web** 拖进“应用程序”后打开。第一次打开时，到 系统设置 → 隐私与安全性 点一次**仍要打开**。详见 [Mac 版 Pi Web](./macos-app.zh-CN.md)。
- **Windows**：把 zip 解压到一个长期存放的文件夹（不要放在 Program Files），运行 **Pi Web.exe**。如果 SmartScreen 提示“Windows 已保护你的电脑”，点**更多信息**，再点**仍要运行**，只需一次。详见 [Windows 版 Pi Web](./windows-app.zh-CN.md)。

### 通过 npm

Pi Web 要求 Node.js 22.19.0 或更高版本。先用 `node --version` 检查版本，然后运行：

```bash
npx @hzrshz/pi-web-remote@latest
```

如果没有自动打开浏览器，请访问 [http://127.0.0.1:30141](http://127.0.0.1:30141)。

如需全局安装 `pi-web-remote` 命令：

```bash
npm install -g @hzrshz/pi-web-remote@latest
pi-web-remote
```

命令：

```bash
pi-web-remote version          # 打印已安装的版本
pi-web-remote status           # 列出正在运行的服务
pi-web-remote stop [--port N]  # 停止正在运行的服务
pi-web-remote open [--port N]  # 在浏览器中打开正在运行的服务
pi-web-remote update [--check] # 更新全局 npm 安装
```

更新时先运行 `pi-web-remote stop`，再运行 `pi-web-remote update`（也可以再次执行同一条安装命令）。卸载时运行 `npm uninstall -g @hzrshz/pi-web-remote`。

`pi-web-remote update` 只更新本包的全局 npm 安装，不会以别的名字安装任何东西，上游 `@agegr/pi-web` 不受影响。

### 便携压缩包（离线安装）

每个 [Release](https://github.com/bluesky4485/pi-web/releases) 还会为各平台提供一个自包含的便携压缩包，里面带有经过校验的 Node.js 运行时和生产依赖，目标机器**既不需要安装 Node.js，也不需要联网**：

| 压缩包 | 运行于 |
| --- | --- |
| `pi-web-remote-v<版本>-linux-x64.tar.gz` | Linux x86-64 |
| `pi-web-remote-v<版本>-linux-arm64.tar.gz` | Linux arm64 |
| `pi-web-remote-v<版本>-mac-arm64.tar.gz` | Apple Silicon 的 macOS |
| `pi-web-remote-v<版本>-win-x64.zip` | Windows x64 |

解压到任意位置，运行该目录里的启动器即可（macOS/Linux 是 `./pi-web-remote`，Windows 是 `pi-web-remote.cmd`）。不会向系统写入任何东西，而且启动器固定使用压缩包自带的运行时，不会去用机器上恰好装的 Node.js：

```bash
tar -xzf pi-web-remote-v2.0.0-linux-x64.tar.gz
cd pi-web-remote-v2.0.0-linux-x64
./pi-web-remote --remote
```

压缩包内 `node_modules` 里的原生二进制是分平台的，因此一个压缩包只能在打包时指定的平台上运行，请用对应平台的包，或改用 npm 安装。更新便携包的做法是解压一个新版本替换旧目录——会话、设置和 API Key 都保存在 pi 自己的 agent 目录（`~/.pi/agent`，pi CLI 也用同一个目录）里，不随目录消失。

## 配置

端口和主机名以命令行参数为准，优先于对应的环境变量。`--no-open` 与 `PI_WEB_NO_OPEN=1` 中任意一个都会关闭自动打开浏览器。运行 `pi-web-remote --help`（或 `-h`）可打印启动选项并以退出码 0 结束，不会启动服务；未知参数会报错并以退出码 1 结束。
| 参数或环境变量 | 用途 | 默认值 |
| --- | --- | --- |
| `--help`、`-h` | 打印启动选项并退出 | — |
| `--port <端口>`、`-p <端口>` 或 `PORT` | 服务端口 | `30141` |
| `--hostname <主机>`、`-H <主机>` 或 `PI_WEB_HOSTNAME` | 监听主机名 | `127.0.0.1` |
| `--remote[=模式]` | 远程暴露 Pi Web：`cloudflare`（默认）、`tailscale` 或 `both`，见[远程访问](#远程访问) | 关闭 |
| `--no-open` 或 `PI_WEB_NO_OPEN=1` | 不自动打开浏览器 | 自动打开 |
| `PI_WEB_APP_NAME` | PWA manifest 的 `name` 和 `short_name`；去除首尾空白，空值使用默认值 | `pi-web-remote` |
| `PI_WEB_ALLOWED_HOSTS` | 额外允许的代理或自定义主机名，多个值用逗号分隔，必须精确匹配 | 未设置 |
| `PI_WEB_PASSWORD` | 启用浏览器密码登录；API 客户端可使用用户名为 `pi` 的 Basic Auth | 不启用认证 |

在启动服务前设置 `PI_WEB_APP_NAME`，例如 `PI_WEB_APP_NAME='工作 Pi' pi-web-remote`。修改后重启服务即可提供新的 manifest，无需重新构建。已安装 PWA 的名称更新由浏览器管理，不保证立即生效；此设置不改变页面标题或图标。
例如：

```bash
pi-web-remote --help
pi-web-remote -p 8080 -H 0.0.0.0 --no-open
pi-web-remote -p 8080 --no-open
PI_WEB_APP_NAME='工作 Pi' pi-web-remote
```

### 远程访问

能访问 Pi Web 的人，都能通过智能体在你的电脑上执行命令。桌面版在菜单里选**允许其他设备访问**并设置密码即可。通过 npm 运行时，只有设置了足够长的随机密码、并且在可信网络中，才监听非回环地址：
```bash
PI_WEB_PASSWORD='足够长的随机密码' pi-web-remote --hostname 0.0.0.0
```

密码不会加密连接。要通过互联网访问，可以用桌面版的**手机远程访问**（测试版，[Mac](./macos-app.zh-CN.md#手机远程访问)、[Windows](./windows-app.zh-CN.md#手机远程访问)），或者用反向代理提供 HTTPS，或者用 VPN；使用反向代理时把代理的主机名加入 `PI_WEB_ALLOWED_HOSTS`。

在不支持 Shared Worker 的浏览器里（部分 Android 浏览器），明文 HTTP 下同时开着很多会话、终端或预览时请求会排队；见 [Serving Pi Web over HTTP/2](./http2.md)。

### Docker

每个版本都会向 `ghcr.io/agegr/pi-web` 发布镜像，见 [Running Pi Web in Docker](./docker.md)。

### HTTP 代理

模型请求会走 `HTTP_PROXY`、`HTTPS_PROXY` 和 `NO_PROXY` 里的代理。

macOS 或 Linux：

```bash
HTTP_PROXY=http://127.0.0.1:7890 \
HTTPS_PROXY=http://127.0.0.1:7890 \
NO_PROXY=localhost,127.0.0.1 \
npx @hzrshz/pi-web-remote@latest
```

Windows PowerShell：

```powershell
$env:HTTP_PROXY = "http://127.0.0.1:7890"
$env:HTTPS_PROXY = "http://127.0.0.1:7890"
$env:NO_PROXY = "localhost,127.0.0.1"
npx @hzrshz/pi-web-remote@latest
```

## 注意事项

- **和 pi 共用**：Pi Web 使用 pi 的 `~/.pi/agent`（或 `PI_CODING_AGENT_DIR`），会话、模型、设置和登录状态两边都一样。要共用会话，就把 Pi Web 运行在 pi 所在的地方：同一台机器、容器或 WSL。
- **文件访问**：文件浏览器只显示 Pi Web 已知的项目文件夹，不能浏览整个磁盘。
- **Git worktree**：见 [Pi Web 里的 Worktree](./worktrees.zh-CN.md)。
- **扩展的网页卡片**：pi 扩展可以把它的工具调用和命令画成聊天里或侧边标签页里的卡片，在 pi CLI 里仍是原来的 TUI。装上两个示例，再开一个新会话，它会提示你试什么：

  ```bash
  pi install npm:@agegr/pi-ask-user
  pi install npm:@agegr/pi-tic-tac-toe
  ```

  `/ask-user-demo` 让 agent 用卡片问你几道选择题；`/tic-tac-toe` 打开一个和 agent 对弈的棋盘。自己写一个：见 [Integration Hooks](./integrations.md#web-cards-for-extension-tools-and-commands)。
- **pi 插件**：为 pi CLI 写的插件可以直接用。怎么安装、显示在哪里、和终端有什么区别，见 [在 Pi Web 里使用 pi 插件](./extensions.zh-CN.md)。
- **集成接口**：嵌入 Pi Web 的应用可以替换会话行的右键菜单，服务端的 pi 扩展可以让会话不因空闲被关闭；见 [Integration Hooks](./integrations.md)。

## 开发

```bash
npm install
npm run dev
```

开发服务器运行在 [http://127.0.0.1:30141](http://127.0.0.1:30141)。常用检查命令：

```bash
npm test
node_modules/.bin/tsc --noEmit
npm run lint
```

`npm run build` 会替换 `.next/` 里的正式构建。如果这个目录里正运行着 `npm start` 的服务，不要执行它。

开始做新功能之前，请先阅读[参与贡献](./CONTRIBUTING.zh-CN.md)，了解哪些改动在范围内以及提交 PR 前的检查项。

贡献者文档：[国际化](./i18n.md)和[发布流程](./release.md)。

## 仓库结构

```text
app/             Next.js 界面和 API 路由
components/      React 界面组件
hooks/           客户端状态和交互 hooks
lib/             会话、智能体、模型、文件、Git 和安全逻辑
public/          静态资源和 PWA 文件
bin/             npm CLI 入口及启动参数解析
scripts/         便携压缩包的打包与自检脚本packaging/       macOS 和 Windows 桌面版docs/            面向用户和贡献者的专题文档
demo/            发布到 GitHub Pages 的静态演示站（见 demo/README.md）
```

开发说明和 `docs/agents/` 下的专题笔记见 [AGENTS.md](../AGENTS.md)。

## 许可证

[MIT](../LICENSE)
