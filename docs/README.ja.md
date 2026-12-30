# Pi Web

[English](../README.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md)

[pi コーディングエージェント](https://github.com/earendil-works/pi) のローカルブラウザー UI です。Pi Web は pi と同じローカル設定とセッションファイルを使用し、ブラウザーから会話の検索と再開、エージェントの実行、モデルやリソースの設定、プロジェクトファイルの確認を行えます。

**このリポジトリは `pi-web-remote` フォークです。** npm パッケージ名は **`@hzrshz/pi-web-remote`**、インストール後のコマンドは **`pi-web-remote`** になります。上流の [agegr/pi-web](https://github.com/agegr/pi-web) の機能に加えて、1 コマンドのリモートアクセス（`--remote`、Cloudflare クイクトンネルまたは Tailscale アドレス経由。[リモートアクセス](#リモートアクセス)を参照）と、Node.js ランタイムを同梱したプラットフォーム別ポータブルバンドル（[ポータブルバンドル](#ポータブルバンドルオフラインインストール)を参照）を提供します。

**[インタラクティブデモを試す →](https://agegr.github.io/pi-web/)**：実際の Pi Web UI がブラウザー内だけで動作し、サンプルのセッション、ファイル、モデルを確認できます。インストールは不要です。返信はあらかじめ用意された内容で、モデルは呼び出しません。
<a href="https://agegr.github.io/pi-web/"><img src="https://raw.githubusercontent.com/agegr/pi-web/main/docs/website.svg" height="56" alt="Pi Web website: agegr.github.io/pi-web"></a>
![構造化された Markdown、ツール呼び出し、プロジェクトナビゲーションとともに pi セッションを表示する Pi Web](https://raw.githubusercontent.com/agegr/pi-web/main/docs/screenshot2.png)

## 機能

- **セッションワークスペース**：プロジェクトごとに会話を閲覧、再開、名前変更、エクスポート、削除し、実行状態、コンテキスト使用量、コスト、コンパクション情報を確認できます。
- **2 種類の分岐**：**New session** は以前のメッセージから独立したセッションファイルを作成し、**Edit from here** は現在のセッション内にブランチを作成します。
- **ほかのセッションの参照**：入力欄で `#` を入力して会話を選ぶと、その記録（長さに上限あり）を過去のコンテキストとしてメッセージに含められます。
- **プロジェクトファイルツール**：ファイルの閲覧とアップロード、Git Diff の確認、ソース、Markdown、画像、音声、PDF、DOCX のプレビューに対応し、変更時は自動更新されます。
- **Git worktree**：同じリポジトリのセッションをまとめたまま、サイドバーからチェックアウトを切り替えられます。
- **Web での設定**：Pi Web を離れずに、Provider のログインと API Key、モデル、モデルテスト、プラグインパッケージ、スキルを管理できます。
- **1 コマンドのリモートアクセス**：`--remote` で UI を公衆トンネルまたは tailnet の後ろに置き、スマートフォンで読み取る QR コードを表示します。
- **英語、簡体字中国語、繁体字中国語、韓国語、ロシア語、アラビア語、フランス語の UI**：初回はブラウザーの言語に従い、設定 → 一般 → 言語から切り替えられます。
## クイックスタート

### デスクトップアプリ

| | ダウンロード | 動作環境 |
| --- | --- | --- |
| **Mac** | [Apple シリコン](https://github.com/agegr/pi-web/releases/latest/download/Pi-Web-macos-arm64.zip) · [Intel](https://github.com/agegr/pi-web/releases/latest/download/Pi-Web-macos-x64.zip) | macOS 13.5 以降 |
| **Windows** | [x64](https://github.com/agegr/pi-web/releases/latest/download/Pi-Web-windows-x64.zip) · [Arm64](https://github.com/agegr/pi-web/releases/latest/download/Pi-Web-windows-arm64.zip) | Windows 10 または 11 |

- **Mac**：zip を開き、**Pi Web** を「アプリケーション」にドラッグして開きます。初回は「システム設定」→「プライバシーとセキュリティ」で**このまま開く**を一度クリックします。詳しくは [Pi Web for Mac](./macos-app.md) を参照してください。
- **Windows**：zip を残しておくフォルダー（Program Files 以外）に展開し、**Pi Web.exe** を実行します。SmartScreen に「Windows によって PC が保護されました」と表示されたら、**詳細情報**、**実行**の順に一度クリックします。詳しくは [Pi Web for Windows](./windows-app.md) を参照してください。

### npm から

Pi Web には Node.js 22.19.0 以降が必要です。`node --version` でバージョンを確認してから、次を実行します：

```bash
npx @hzrshz/pi-web-remote@latest
```

ブラウザーが開かない場合は [http://127.0.0.1:30141](http://127.0.0.1:30141) にアクセスしてください。

`pi-web-remote` コマンドをグローバルにインストールする場合：

```bash
npm install -g @hzrshz/pi-web-remote@latest
pi-web-remote
```

コマンド：

```bash
pi-web-remote version          # インストール済みのバージョンを表示
pi-web-remote status           # 実行中のサーバーを一覧表示
pi-web-remote stop [--port N]  # 実行中のサーバーを停止
pi-web-remote open [--port N]  # 実行中のサーバーをブラウザーで開く
pi-web-remote update [--check] # グローバル npm インストールを更新
```

更新時は `pi-web-remote stop` を実行してから `pi-web-remote update` を実行します（同じインストールコマンドの再実行でも構いません）。アンインストールするには `npm uninstall -g @hzrshz/pi-web-remote` を実行します。

`pi-web-remote update` はこのパッケージのグローバル npm インストールのみを更新します。別の名前のものでインストールし直すことはしないので、上流の `@agegr/pi-web` は影響を受けません。

### ポータブルバンドル（オフラインインストール）

各 [Release](https://github.com/bluesky4485/pi-web/releases) には、プラットフォーム別に自己完結したポータブルバンドルも同梱されます。検証済みの Node.js ランタイムと本番依存関係を内包しているため、コピー先のマシンには Node.js もインターネット接続も不要です：

| バンドル | 動作する環境 |
| --- | --- |
| `pi-web-remote-v<version>-linux-x64.tar.gz` | Linux x86-64 |
| `pi-web-remote-v<version>-linux-arm64.tar.gz` | Linux arm64 |
| `pi-web-remote-v<version>-mac-arm64.tar.gz` | Apple Silicon の macOS |
| `pi-web-remote-v<version>-win-x64.zip` | Windows x64 |

任意の場所に展開し、そのフォルダにあるランチャーを実行するだけです（macOS/Linux は `./pi-web-remote`、Windows は `pi-web-remote.cmd`）。システムには何も書き込まず、ランチャーはバンドル内のランタイムを必ず使用するので、マシンに偶然入っている Node.js は使われません：

```bash
tar -xzf pi-web-remote-v2.0.0-linux-x64.tar.gz
cd pi-web-remote-v2.0.0-linux-x64
./pi-web-remote --remote
```

`node_modules` にプラットフォーム固有のネイティブバイナリが含まれるため、バンドルは作成対象としたプラットフォームでのみ動作します。対応するバンドルを使うか、npm からインストールしてください。バンドルの更新は新しい Release を同じ名前のフォルダに展開して置き換えます。セッション、設定、API Key は pi 自身のエージェントディレクトリ（`~/.pi/agent`、pi CLI と共通）に保存されるので、フォルダの入れ替えでは失われません。

## 設定

ポートとホスト名では、コマンドラインオプションが対応する環境変数より優先されます。`--no-open` と `PI_WEB_NO_OPEN=1` は、どちらを指定してもブラウザーの自動起動が無効になります。`pi-web-remote --help`（または `-h`）で起動オプションを表示して終了します。未知のオプションはエラーで終了します。
| オプションまたは環境変数 | 用途 | デフォルト |
| --- | --- | --- |
| `--help`、`-h` | 起動オプションを表示して終了 | — |
| `--port <port>`、`-p <port>`、または `PORT` | サーバーポート | `30141` |
| `--hostname <host>`、`-H <host>`、または `PI_WEB_HOSTNAME` | バインドするホスト名 | `127.0.0.1` |
| `--remote[=mode]` | Pi Web をリモート公開：`cloudflare`（デフォルト）、`tailscale`、`both`。[リモートアクセス](#リモートアクセス)を参照 | 無効 |
| `--no-open` または `PI_WEB_NO_OPEN=1` | ブラウザーを自動的に開かない | 自動的に開く |
| `PI_WEB_APP_NAME` | インストールした PWA の名前（既定は `pi-web-remote`） | `pi-web-remote` |
| `PI_WEB_SKIP_VERSION_CHECK=1` | Pi Web の更新チェックを無効化 | 未設定 |
| `PI_WEB_ALLOWED_HOSTS` | Pi Web が受け付けるほかのホスト名（リバースプロキシのものなど）、カンマ区切り | 未設定 |
| `PI_WEB_FRAME_ANCESTORS` | Pi Web を iframe に埋め込めるオリジン、カンマ区切り | 同一オリジンのみ |
| `PI_WEB_WORKTREE_BASE_SUFFIX` | 新しい worktree を作成するフォルダ名の末尾 | `-worktrees` |
| `PI_WEB_PASSWORD` | ログイン用のパスワード。API クライアントはユーザー名 `pi` の Basic Auth を使用 | パスワードなし |
| `PI_WEB_IDLE_TIMEOUT_MS` | アイドル状態のセッションを閉じるまでのミリ秒。`0` で閉じない | `600000`（10 分） |
| `PI_WEB_SHUTDOWN_DEADLINE_MS` | 拡張機能が `session_shutdown` を処理できるミリ秒 | `5000`（5 秒） |
| `PI_CODEMODE_MAX_WORKERS` | すべてのセッションで同時に実行できる codemode スクリプト数。各スクリプトは最大 256 MB | `8` |

例：

```bash
pi-web-remote --help
pi-web-remote -p 8080 -H 0.0.0.0 --no-open
pi-web-remote -p 8080 --no-open
PI_WEB_APP_NAME='Work Pi' pi-web-remote
```

### リモートアクセス

Pi Web にアクセスできる人は、エージェントを通じてこのコンピューターでコマンドを実行できます。デスクトップアプリでは、メニューの **Allow Access from Other Devices** を選んでパスワードを設定します。npm から実行する場合は、十分に長いランダムなパスワードを設定し、信頼できるネットワークでのみループバック以外のアドレスにバインドしてください：
```bash
PI_WEB_PASSWORD='十分に長いランダムなパスワード' pi-web-remote --hostname 0.0.0.0
```

パスワードは接続を暗号化しません。インターネット経由で使う場合は、リバースプロキシによる HTTPS か VPN を使い、プロキシのホスト名を `PI_WEB_ALLOWED_HOSTS` に追加してください。

Shared Worker に対応していないブラウザー（一部の Android ブラウザー）では、平文 HTTP でチャット、ターミナル、プレビューを多数開くとリクエストが待たされます。[Serving Pi Web over HTTP/2](./http2.md) を参照してください。

### Docker

リリースごとに `ghcr.io/agegr/pi-web` へイメージを公開しています。[Running Pi Web in Docker](./docker.md) を参照してください。

### HTTP プロキシ

モデルへのリクエストは `HTTP_PROXY`、`HTTPS_PROXY`、`NO_PROXY` のプロキシを経由します。

macOS または Linux：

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

## 注意事項

- **pi と共有**：Pi Web は pi の `~/.pi/agent`（または `PI_CODING_AGENT_DIR`）を使うので、セッション、モデル、設定、ログイン状態は両方で同じです。セッションを共有するには、pi と同じ場所（同じマシン、コンテナー、WSL）で Pi Web を実行してください。
- **ファイルアクセス**：ファイルブラウザーに表示されるのは Pi Web が知っているプロジェクトフォルダーだけで、ディスク全体ではありません。
- **Git worktree**：[Worktrees in Pi Web](./worktrees.md) を参照してください。
- **拡張機能の Web カード**：pi 拡張機能はツール呼び出しやコマンドを、チャット内やサイドのタブにカードとして描けます。pi CLI では従来どおり TUI です。2 つの例をインストールして新しいセッションを開くと、何を試せばよいか表示されます：

  ```bash
  pi install npm:@agegr/pi-ask-user
  pi install npm:@agegr/pi-tic-tac-toe
  ```

  `/ask-user-demo` ではエージェントがカードで選択式の質問をし、`/tic-tac-toe` ではエージェントと対戦する盤面が開きます。自作するには [Integration Hooks](./integrations.md#web-cards-for-extension-tools-and-commands) を参照してください。
- **pi プラグイン**：pi CLI 向けのプラグインはそのまま使えます。インストール方法、表示される場所、ターミナルとの違いは [Using pi Plugins in Pi Web](./extensions.md) を参照してください。
- **連携フック**：Pi Web を組み込むアプリはセッション行のコンテキストメニューを置き換えられ、サーバー側の pi 拡張機能はセッションのアイドル終了を防げます。[Integration Hooks](./integrations.md) を参照してください。

## 開発

```bash
npm install
npm run dev
```

開発サーバーは [http://127.0.0.1:30141](http://127.0.0.1:30141) で動作します。一般的なチェックは次のコマンドで実行します：

```bash
npm test
node_modules/.bin/tsc --noEmit
npm run lint
```

`npm run build` は `.next/` の本番ビルドを置き換えます。`npm start` のサーバーが動作中のチェックアウトでは実行しないでください。

新機能に取りかかる前に、[Contributing](../CONTRIBUTING.md) で対象範囲とプルリクエスト前のチェック項目を確認してください。

コントリビューター向けガイド：[Internationalization](./i18n.md) と [Release process](./release.md)。

## リポジトリ構成

```text
app/             Next.js UI と API ルート
components/      React UI コンポーネント
hooks/           クライアントの状態と操作に関する hooks
lib/             セッション、エージェント、モデル、ファイル、Git、セキュリティのロジック
public/          静的アセットと PWA ファイル
bin/             npm CLI エントリポイントと起動オプションの解析
scripts/         ポータブルバンドルの作成と検証スクリプトpackaging/       macOS と Windows のデスクトップアプリdocs/            ユーザーおよびコントリビューター向けの個別ガイド
demo/            GitHub Pages で公開する静的デモ（demo/README.md を参照）
```

開発メモと `docs/agents/` のトピックノートについては [AGENTS.md](../AGENTS.md) を参照してください。

## ライセンス

[MIT](../LICENSE)
