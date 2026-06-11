Plasma — ドキュメント

概要
プラズマはパレットベースで色相を周期的に変化させる表現です。ImageData に直接ピクセル値を書き込み、putImageData で描画するのが一般的です。

処理の概要
- start(): パレット（RGB 配列）を生成、ImageData のバッファを確保
- resize(w,h,dpr): デバイスピクセルサイズに合わせた ImageData を確保
- render(t, dt): 各ピクセルの色インデックスを数式（sin/cos の多重合成）で計算してバッファへ書き込む。最後に putImageData

技術的ポイントと最適化
- ImageData は可能な限り再利用する（毎フレーム new しない）。resize 時のみ再作成。
- 可能なら Uint32 ビューを使って 32-bit 書き込みで高速化（エンディアン注意）。
- devicePixelRatio による backing-buffer サイズと CSS 表示サイズを区別して扱う。
- 多重 sin 計算は重いため、WebAssembly や WebWorker にオフロードする選択肢を検討。

表現の工夫
- パレットを周期的にローテーションして色が流れるように見せる
- ノイズ関数（Perlin / Simplex）を取り入れると有機的な動きになる

注意点
- 大きな解像度での putImageData はコストが高い。必要最小画素数に下げる工夫をする。
