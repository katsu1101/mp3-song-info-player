# とじょりん音楽プレイヤー

戸定梨香さん（とじょりん）関連の音楽ファイルを、ブラウザで再生するためのプレイヤーです。

- 公開サイト: https://katsu1101.github.io/mp3-song-info-player/
- GitHub リポジトリ: https://github.com/katsu1101/mp3-song-info-player

## できること

- 手元のフォルダを選んで、フォルダ内の音楽ファイルをまとめて読み込む
- 曲名・アーティスト・ジャケット画像・歌詞を表示する
- アルバム単位で曲を並べて表示する（グリッド／リスト表示、大きさの切り替え）
- 連続再生、シャッフル再生
- Fantia の対応表をもとに、年・ディスク番号順に曲を並べる
- ホーム画面に追加してアプリのように使う

音楽ファイルはサーバーへ送信されません。ブラウザが手元のフォルダを直接読みます。

## 使い方

1. [公開サイト](https://katsu1101.github.io/mp3-song-info-player/) を開く
2. メニューから「フォルダを選ぶ」で、音楽ファイルの入ったフォルダを選ぶ
3. 読み込みが終わったら、曲を選んで再生する

曲数やジャケット画像が多いと、読み込みに少し時間がかかります。

一度選んだフォルダはブラウザに保存されるので、次回からは再接続だけで読み込めます。保存した情報を消したいときは、メニューの「リセット」を使ってください。

### 対応しているファイル

| 種類 | 拡張子 |
| --- | --- |
| 音声 | mp3 / wav / ogg |
| 動画 | mp4 / m4v / webm / mov |
| 画像 | jpg / jpeg / png / gif / webp |
| 歌詞 | txt（曲ファイルと同名） |
| 曲情報 | json（曲ファイルと同名） |

曲ファイルと同名の画像・歌詞・曲情報ファイルがあると、その曲に紐付けて表示します。フォルダ内の `artwork.jpg`、`cover.jpg`、`album.jpg`、`folder.jpg` などは、アルバムの代表画像として使います。

### 曲情報ファイル（JSON）

曲ファイルと同名の JSON ファイルで、曲情報を補えます。

```json
{
  "schemaVersion": 1,
  "title": "曲名",
  "artist": "アーティスト名",
  "albumTitle": "アルバム名",
  "albumArtist": "アルバムアーティスト名",
  "discNo": "1",
  "trackNo": 1,
  "artworkFileName": "cover.jpg"
}
```

すべての項目は任意です。

### 動作環境

フォルダを選ぶ機能（File System Access API）を使うため、Chrome や Edge など、対応したブラウザが必要です。iPhone の Safari など、対応していないブラウザではフォルダを選べません。

## 開発

Next.js + TypeScript の静的サイトです。パッケージ管理は pnpm を使います。

```shell
pnpm install
pnpm dev
```

| コマンド | 内容 |
| --- | --- |
| `pnpm dev` | 開発サーバーを起動 |
| `pnpm build` | 静的サイトを `out/` へ書き出す |
| `pnpm lint` | ESLint で検査 |
| `pnpm test` | TypeScript の型検査 |

`master` ブランチへプッシュすると、GitHub Actions がビルドして GitHub Pages へ公開します。

### 技術構成

- Next.js / React / TypeScript
- Tailwind CSS / Sass
- music-metadata（曲のタグ読み込み）
- idb（フォルダの保存）
- react-lrc（歌詞表示）
- lucide-react（アイコン）

### Fantia 対応表の更新

対応表は `src/features/mp3/const/fantia-mapping.ts` にあります。1行が1曲で、タブ区切りで次の順に書きます。

```text
ID	年	ディスク番号	曲名	アーティスト名
```
