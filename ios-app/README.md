# 付箋ボード iPad / iPhone アプリ

`../index.html`（Webの付箋ボード）をそのまま中身に使った iOS アプリです（Capacitor 8）。
アプリ版だけの機能:

- アプリを開いている間は画面が消えない
- iPhone / iPad 標準の音声認識で、声で付箋を書ける
- ホーム画面のアイコンから全画面で起動

対応: iOS / iPadOS 15 以上

## Mac でビルドして自分の iPad・iPhone に入れる

必要なもの: Mac、Xcode（App Store から無料）、Node.js（https://nodejs.org の LTS）、Apple ID

1. ターミナルでこのフォルダに移動して準備
   ```bash
   cd fusen-board/ios-app
   npm install
   npm run build
   npm run open
   ```
2. Xcode が開いたら、左の「App」→「Signing & Capabilities」
   - Team: 自分の Apple ID を選ぶ（なければ「Add an Account…」）
   - Bundle Identifier が使えないと言われたら、末尾を自分だけの文字に変える
3. iPad（または iPhone）をケーブルで Mac につなぎ、Xcode 上部の実行先で選んで ▶︎
4. 初回だけ iPad 側で: 設定 → 一般 → VPNとデバイス管理 → 自分の Apple ID を「信頼」
   - iOS 16 以降は 設定 → プライバシーとセキュリティ →「デベロッパモード」もオン

無料の Apple ID の場合、アプリは 7 日で開けなくなります。そのときは手順 3 をもう一度。
Apple Developer Program（有料）に入っていれば 1 年有効です。

## Web版を直したあと

`../index.html` を更新したら、`npm run build` をしてから Xcode で ▶︎。
