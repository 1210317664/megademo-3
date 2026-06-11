# MEGADEMO Player（モジュール版）

短い説明

ブラウザで動く Amiga デモシーン風のエフェクト集と再生プレーヤーです。ES Modules 構成で、第三者が簡単にエフェクト（Effect）を追加できる設計になっています。

目次
- 概要
- クイックスタート
- エフェクト開発者向け API
- セキュリティとベストプラクティス
- ドキュメント
- 今後の改善案

概要

本プロジェクトは Canvas 2D を用いた複数のデモ例（Raster Bars, Plasma, Starfield, Sine Scroller, Sine Tunnel）を収録します。プレーヤーは effect クラスを登録し、実行時にインスタンス化して再生します。

クイックスタート

1. リポジトリをクローンまたはダウンロード
2. プロジェクトルートで HTTP サーバを起動（file:// は動作制限あり）:
   ```
   python3 -m http.server 8000
   ```
3. ブラウザで http://localhost:8000 を開く

エフェクト開発者向け API

- コンストラクタ: constructor(ctx, canvas)
- ライフサイクル:
  - start(): 初期化（リソース確保等）
  - stop(): 終了処理（リソース解放）
  - render(t, dt): 描画（t: DOMHighResTimeStamp、dt: 前フレームからの経過ミリ秒）
  - resize(w, h, dpr): CSS ピクセル幅・高さと devicePixelRatio

実装上の重要点
- Player は高 DPI 対応のために内部で ctx.setTransform(dpr,0,0,dpr,0,0) を実行します。Effect は CSS ピクセル座標（w,h）で描画すればよい。
- register(name, Class) はクラス参照を保持し、play() 呼び出し時にインスタンス化します。

セキュリティとベストプラクティス

- コンストラクタで副作用（fetch、DOM 書き換え、ファイル I/O 等）を行わない。遅延初期化は start() で行う。
- render() は短時間で終了させる（重い計算は WebWorker へ移す）。
- サードパーティのエフェクトはコードレビュー、署名、あるいは iframe/WASM による隔離を検討する。

ドキュメント

- src/effect.js: Effect ベースクラス
- src/player.js: プレーヤー本体
- src/effects/: サンプルエフェクト
- docs/: 各エフェクトの解説とチュートリアル（template ベース）

今後の改善案

1. WebWorker による負荷分散（推奨）
2. WebGL（GLSL）版エフェクトサンプル
3. サードパーティデモのサンドボックス化（iframe/WASM）

ライセンス

本リポジトリのライセンスを明記してください（例: MIT）。

Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>
