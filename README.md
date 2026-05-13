# ポカヨケ スイッチ設定ツール

ランプ番号（001〜127）とスイッチ（1, 2, 4, 8, 16, 32, 64）の相互変換ツールです。

## ローカルで動かす

```bash
npm install
npm run dev
```

ブラウザで `http://localhost:5173` を開きます。

## Vercel にデプロイする手順

### 1. GitHubにリポジトリを作成

1. https://github.com にログイン
2. 右上の「+」→「New repository」をクリック
3. リポジトリ名を入力（例：`pokayoke-switch`）
4. 「Create repository」をクリック

### 2. コードをアップロード

```bash
cd pokayoke-app
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/あなたのユーザー名/pokayoke-switch.git
git push -u origin main
```

### 3. Vercel で公開

1. https://vercel.com にアクセスし、GitHubアカウントでログイン
2. 「Add New Project」をクリック
3. 先ほど作成したリポジトリを選択
4. 「Deploy」をクリック

以上で `https://pokayoke-switch.vercel.app` のようなURLが発行され、
誰でもどこからでもアクセスできるようになります。
