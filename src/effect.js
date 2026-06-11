// Effect base class — extend this to create new demos.
// resize(w, h, dpr) will be called with CSS pixel size and devicePixelRatio.
export class Effect {
  constructor(ctx, canvas){
    this.ctx = ctx;
    this.canvas = canvas;
    this.w = canvas.clientWidth || canvas.width || 800;
    this.h = canvas.clientHeight || canvas.height || 480;
    this.dpr = window.devicePixelRatio || 1;
    this.name = 'Unnamed';
  }
  start(){}
  stop(){}
  render(t, dt){}
  // w,h: CSS pixels. dpr: devicePixelRatio
  resize(w,h,dpr){ this.w = w; this.h = h; this.dpr = dpr || this.dpr; }
}
export default Effect;
