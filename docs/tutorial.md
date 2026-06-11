「template.js」をベースにしたデモ作成チュートリアル

前提
- このプロジェクトは src/effect.js（Effect 基底）と Player（src/player.js）を提供しています。
- エフェクトは src/effects フォルダにモジュールとして配置し、main.js で player.register() すれば自動的に利用できます。

手順
1. ファイルを作る
   src/effects/MyDemo.js を作成し、template.js を参考にクラスを定義する。デフォルトエクスポートで Effect を継承したクラスをエクスポートすること。

   例（最小構成）
   import Effect from '../effect.js';
   export default class MyDemo extends Effect{
     constructor(ctx, canvas){ super(ctx, canvas); this.name = 'My Demo'; }
     start(){ /* 初期化 */ }
     resize(w,h,dpr){ super.resize && super.resize(w,h,dpr); }
     render(t,dt){ const ctx=this.ctx; ctx.fillStyle='#000'; ctx.fillRect(0,0,this.w,this.h); }
   }

2. main.js に登録
   import MyDemo from './effects/MyDemo.js';
   player.register('My Demo', MyDemo);

3. 実行とデバッグ
   - HTTP サーバで配信してブラウザを開く
   - 開発者コンソールでエラーを確認
   - start()/stop()/resize() を使って状態を管理する

ベストプラクティス
- コンストラクタで副作用（fetch, DOM 操作, 長時間処理）をしない。start() で遅延初期化する
- 描画は this.ctx を使い、座標は CSS ピクセル単位（Player が ctx.setTransform しているため）
- 高負荷な計算は WebWorker に移す。Worker と共有する場合は構造化可能なデータのみ渡す
- リソース（Image, Audio など）は stop() で解放する

デバッグのコツ
- console.log を適切に入れて start()/render()/resize() の呼ばれ方を確認
- 小さなキャンバスサイズでテストしてから高解像度に切り替える
- ブラウザの Performance タブでフレームタイムを観察し、ボトルネックを特定する

公開時の注意
- サードパーティへ配布する場合は Effect API のバージョンを明記
- 悪意のあるコード混入を防ぐため、外部のデモは検査してから登録すること
