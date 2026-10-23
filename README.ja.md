<p align="center">
  <img src="icons/icon128.png" width="88" alt="">
</p>

<h1 align="center">Fusion Manage Global Demo Switcher</h1>

<p align="center">
  <a href="README.md">English</a> &nbsp;·&nbsp; <b>日本語</b> &nbsp;·&nbsp; <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  <a href="https://github.com/yjyoo122/fusion-manage-translator/releases/latest"><img src="https://img.shields.io/github/v/release/yjyoo122/fusion-manage-translator?label=%E6%9C%80%E6%96%B0%E3%83%90%E3%83%BC%E3%82%B8%E3%83%A7%E3%83%B3&color=0696d7" alt="最新バージョン"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/%E5%A4%89%E6%9B%B4%E5%B1%A5%E6%AD%B4-CHANGELOG-555" alt="変更履歴"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-555" alt="MIT ライセンス"></a>
</p>

**Autodesk Fusion Manage** の画面表示を、その場で **英語（オリジナル）・日本語・韓国語・ドイツ語** に切り替える Chrome 拡張機能です。同じデモ環境のまま、国や言語の異なるお客様に向けてデモを行えます。

切り替わるのは画面上のラベル表示だけです。Fusion Manage のデータを変更・保存・送信することは一切ありません。

<p align="center">
  <img src="docs/images/popup.png" width="300" alt="拡張機能のポップアップ画面。Original・日本語・한국어・Deutsch から選択">
</p>

## 目次

- [主な機能](#features)
- [はじめる前に](#requirements)
- [インストール手順（初回）](#install)
- [使い方](#usage)
- [新しいバージョンへの更新](#update)
- [アンインストール](#uninstall)
- [困ったときは](#troubleshooting)
- [プライバシーと権限](#privacy)
- [バージョン履歴](#history)

<a id="features"></a>
## 主な機能

- **ワンクリックで言語切り替え** — ツールバーのアイコンから Original（英語）／日本語／한국어／Deutsch を選ぶだけです。
- **Fusion Manage 画面内の言語メニュー** — Fusion Manage のヘッダーに言語切り替えのドロップダウンを表示できます。デモの途中でも拡張機能を開かずに切り替えられます（非表示にもできます）。
- **1 言語あたり 1,200 語以上の Fusion Manage 用語に対応** — メニュー、タブ、ボタン、項目名、ワークフローやプロジェクト管理の画面などを翻訳します。
- **データはそのまま** — 品目番号などのレコード番号、日付、メールアドレス、ユーザーが入力した内容は翻訳せず、触れません。
- **選んだ言語を記憶** — 別のページを開いても、選んだ言語のまま表示されます。
- **デバッグ表示** — 現在の言語や翻訳したラベル数を確認でき、トラブル時の切り分けに使えます。
- 動作するのは Fusion Manage のページ（`https://*.autodeskplm360.net`）**だけ** です。

<a id="requirements"></a>
## はじめる前に

| 必要なもの | 補足 |
|---|---|
| **Google Chrome**（または Microsoft Edge）／Windows・Mac | Edge の場合も手順はほぼ同じです。[Microsoft Edge を使う場合](#edge) を参照してください。 |
| **Fusion Manage テナント** へのアクセス | アドレスは `https://会社名.autodeskplm360.net` のような形式です。 |
| Chrome の **デベロッパー モード** を使える環境 | 会社で管理されている PC では使えないことがあります。スイッチがグレーアウトしている場合は [困ったときは](#troubleshooting) を参照してください。 |
| 所要時間：約 **5 分** | |

> [!NOTE]
> この拡張機能は Chrome ウェブストアでは配布していません。PC 上のフォルダーから直接読み込んでインストールします（「パッケージ化されていない拡張機能を読み込む」）。そのためデベロッパー モードが必要で、更新も手動で行います（1 分ほどで終わります。[更新手順](#update) を参照）。

<a id="install"></a>
## インストール手順（初回）

### 手順 1 — 最新版をダウンロードする

1. **[最新リリースのページ](https://github.com/yjyoo122/fusion-manage-translator/releases/latest)** を開きます。
2. **Assets** の中にある **`fusion-manage-translator-vX.Y.Z.zip`**（X.Y.Z はバージョン番号）をクリックしてダウンロードします。

> [!TIP]
> ダウンロードするのは `fusion-manage-translator-v….zip` です。「Source code (zip)」でも動作しますが、説明書などの余分なファイルが含まれ、フォルダーも 1 階層深くなります。

### 手順 2 — ずっと置いておけるフォルダーに展開する

1. ダウンロードした ZIP を右クリックし、**［すべて展開...］** を選びます。
2. 展開先に、削除しない場所を指定します。例：**`C:\Tools\FusionManageTranslator`**
   *（Mac の場合：ZIP をダブルクリックして展開し、できたフォルダーを `書類/FusionManageTranslator` などに移動します。）*
3. そのフォルダーを開き、**`manifest.json` がフォルダーの直下にある** ことを確認します（さらに別のフォルダーの中に入っていないこと）。

> [!IMPORTANT]
> Chrome はこのフォルダーから直接拡張機能を読み込みます。インストール後に **フォルダーを削除・移動・名前変更しないでください**。「ダウンロード」フォルダーに置いたままにすると、整理の際に消してしまうことがあるので避けてください。フォルダーがなくなると拡張機能も使えなくなります。

### 手順 3 — 拡張機能ページを開いて「デベロッパー モード」をオンにする

1. Chrome のアドレスバーに **`chrome://extensions`** と入力して Enter キーを押します。
2. 右上の **［デベロッパー モード］** をオンにします。

<img src="docs/images/ja/step3-developer-mode.png" width="760" alt="chrome://extensions の画面。右上のデベロッパー モードのスイッチを赤枠で表示">

### 手順 4 —「パッケージ化されていない拡張機能を読み込む」でフォルダーを選ぶ

1. 新しく 3 つのボタンが表示されます。**［パッケージ化されていない拡張機能を読み込む］** をクリックします。
2. 表示されたウィンドウで、手順 2 のフォルダー（`manifest.json` が入っているフォルダー）を選び、**［フォルダーの選択］** をクリックします。

<img src="docs/images/ja/step4-load-unpacked.png" width="760" alt="ページ左上の「パッケージ化されていない拡張機能を読み込む」ボタンを赤枠で表示">

### 手順 5 — インストールできたことを確認する

**Fusion Manage Global Demo Switcher** のカードがバージョン番号付きで表示されます。カード右下のスイッチが **オン（青）** になっていることを確認してください。

<img src="docs/images/ja/step5-installed.png" width="760" alt="拡張機能ページに表示された Fusion Manage Global Demo Switcher のカード">

> [!NOTE]
> カードに表示される ID は PC ごとに異なります。問題ありません。

### 手順 6 — アイコンをツールバーに固定する

1. アドレスバー右側の **拡張機能アイコン**（パズルのピース 🧩）をクリックします。
2. **Fusion Manage Global Demo Switcher** の横にある **ピン** 📌 をクリックします。

地球儀のアイコンがツールバーに常に表示されるようになります。

### 手順 7 — 動作を確認する

1. Fusion Manage のテナントを開きます。**すでに開いていた場合は、ページを再読み込み（F5）してください。** 拡張機能はインストール後に読み込んだページでのみ動作します。
2. 拡張機能のアイコンをクリックし、言語を選びます。画面の表示がすぐに切り替わります。
3. 英語に戻すときは **Original** を選びます。

これでセットアップは完了です。🎉

<a id="edge"></a>
### Microsoft Edge を使う場合

手順は Chrome とほぼ同じです。異なるのは次の 2 点です。

- `chrome://extensions` の代わりに **`edge://extensions`** を開きます。
- Edge では **［開発者モード］** のスイッチが画面左側のメニューにあります（メニューが見えない場合はウィンドウの幅を広げてください）。オンにしたら、Chrome の「パッケージ化されていない拡張機能を読み込む」にあたる **［展開して読み込みます］** をクリックします。

<a id="usage"></a>
## 使い方

| やりたいこと | 操作 |
|---|---|
| 表示言語を切り替える | ツールバーのアイコン → **Original／日本語／한국어／Deutsch** を選択。Fusion Manage のヘッダーにある言語メニューからも切り替えられます。 |
| 英語に戻す | **Original** を選択します。 |
| Fusion Manage 画面内の言語メニューを消す | ツールバーのアイコン → **Show header dropdown** をオフにします。 |
| 動作しているか確認する | ツールバーのアイコンを開き、状態表示が **Active on Fusion Manage page** になっていることを確認します。**Debug info** には翻訳したラベル数が表示されます。 |

> [!NOTE]
> 拡張機能のポップアップ自体の表示は英語です。

<a id="update"></a>
## 新しいバージョンへの更新

「パッケージ化されていない拡張機能」は自動では更新されません。新しいバージョンが公開されたら、次の手順で更新してください。

1. [最新リリースのページ](https://github.com/yjyoo122/fusion-manage-translator/releases/latest) から、新しい **`fusion-manage-translator-vX.Y.Z.zip`** をダウンロードします。
2. **手順 2 で使ったのと同じフォルダー** に展開します。上書きの確認が表示されたら **［ファイルを置き換える］** を選びます。
3. **`chrome://extensions`** を開き、拡張機能のカードにある **再読み込みボタン ↻** をクリックします。カードのバージョン番号が新しいものに変わります。
4. 開いている Fusion Manage のタブを再読み込み（F5）します。

<img src="docs/images/ja/update-reload.png" width="420" alt="拡張機能カードのバージョン番号と再読み込みボタンを赤枠で表示">

**今のバージョンを確認するには：** カードに表示されているバージョン番号と、このページ上部の「最新バージョン」バッジを比べてください。各バージョンの変更内容は [変更履歴（CHANGELOG）](CHANGELOG.md) にまとめています。

> [!TIP]
> Git でこのリポジトリをクローンしている場合は、手順 1〜2 の代わりにフォルダーで `git pull` を実行し、再読み込みしてください。

<a id="uninstall"></a>
## アンインストール

1. `chrome://extensions` を開き、**Fusion Manage Global Demo Switcher** の **［削除］** をクリックします。
2. 手順 2 のフォルダーを削除します。

<a id="troubleshooting"></a>
## 困ったときは

| 症状 | 対処方法 |
|---|---|
| 読み込み時に **manifest に関するエラー**（「Manifest file is missing or unreadable」など）が表示される | 選んだフォルダーの階層が違います。`manifest.json` が直下にあるフォルダーを選んでください（多くの場合、思っているより 1 階層下です）。 |
| **デベロッパー モードがグレーアウト** している、または「組織によって管理されています」と表示される | 会社の IT ポリシーでこの種の拡張機能が制限されています。利用者側では回避できないため、社内の IT 部門にご相談ください。 |
| **何も翻訳されない** | ① アドレスが `https://….autodeskplm360.net` か確認します。② ページを再読み込み（F5）します。③ `chrome://extensions` で拡張機能のスイッチがオンか確認します。④ アイコンをクリックし、*Original* 以外の言語を選びます。 |
| **一部の語句が英語のまま** | 翻訳するのは Fusion Manage 標準の用語だけです。品目名・説明・カスタム項目の値など、お客様のデータは意図的に翻訳しません。テナント独自のカスタム項目名は、用語集に未登録の場合があります。 |
| ファイルを動かした後、**拡張機能が消えた／エラーが出る** | 手順 2 のフォルダーが移動または削除されています。元の場所に戻すか、［削除］してから新しい場所で手順 4 をやり直してください。 |
| **言語メニューがヘッダーの何かに重なる** | ポップアップで **Show header dropdown** をオフにし、ツールバーのアイコンから切り替えてください。 |

解決しない場合は、スクリーンショットとバージョン番号を添えて [Issue を作成](https://github.com/yjyoo122/fusion-manage-translator/issues) してください。

<a id="privacy"></a>
## プライバシーと権限

- アクセス解析やトラッキングは行いません。翻訳サービスへの通信もありません（訳語はすべて拡張機能に内蔵しています）。
- Fusion Manage のページ上の文字は、画面のラベルを置き換えるためだけに読み取ります。データを変更・保存・送信することはありません。

| 権限 | 用途 |
|---|---|
| `storage` | 選んだ言語と、ヘッダーの言語メニューの表示設定を記憶するため |
| `activeTab`、`scripting` | ツールバーのポップアップから、開いている Fusion Manage のタブに言語の指示を送るため |
| `https://*.autodeskplm360.net/*` へのアクセス | 拡張機能が動作する唯一のサイトです |

<a id="history"></a>
## バージョン履歴

- **[CHANGELOG.md](CHANGELOG.md)** — バージョンごとの変更内容
- **[Releases](https://github.com/yjyoo122/fusion-manage-translator/releases)** — 過去のバージョンも含めてダウンロードできます

## ライセンス

[MIT](LICENSE)
