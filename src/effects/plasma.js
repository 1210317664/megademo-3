import Effect from '../effect.js';

export default class Plasma extends Effect{
  constructor(ctx, canvas){ super(ctx, canvas); this.name = 'Plasma'; this.pal = new Uint8ClampedArray(768); }
  start(){
    for(let i=0;i<256;i++){
      const r = Math.floor(128+128*Math.sin(i/255*Math.PI*2));
      const g = Math.floor(128+128*Math.sin(i/255*Math.PI*2 + 2));
      const b = Math.floor(128+128*Math.sin(i/255*Math.PI*2 + 4));
      this.pal[i*3]=r;this.pal[i*3+1]=g;this.pal[i*3+2]=b;
    }
    // imageData will be created/resized in resize()
    const pxW = Math.max(1, Math.floor(this.w * (this.dpr || 1)));
    const pxH = Math.max(1, Math.floor(this.h * (this.dpr || 1)));
    this.image = this.ctx.createImageData(pxW, pxH);
  }
  resize(w,h,dpr){
    super.resize && super.resize(w,h,dpr);
    const pxW = Math.max(1, Math.floor(w * (dpr || this.dpr)));
    const pxH = Math.max(1, Math.floor(h * (dpr || this.dpr)));
    this.image = this.ctx.createImageData(pxW, pxH);
  }
  render(t, dt){
    const id = this.image; const data = id.data;
    const time = t/800;
    const pxW = Math.max(1, Math.floor(this.w * (this.dpr || 1)));
    const pxH = Math.max(1, Math.floor(this.h * (this.dpr || 1)));
    // fill pixel buffer (device pixels) and then draw it scaled (ctx transform handles CSS->device)
    for(let y=0;y<pxH;y++){
      for(let x=0;x<pxW;x++){
        const v = Math.floor((128 + (128*Math.sin(x/16 + time)) + 128*Math.sin(y/8 + time*1.2) + 128*Math.sin((x+y)/32 + Math.sin(time)))) & 255;
        const p = (y*pxW + x)*4;
        data[p] = this.pal[v*3];
        data[p+1] = this.pal[v*3+1];
        data[p+2] = this.pal[v*3+2];
        data[p+3] = 255;
      }
    }
    // draw at 0,0 — with canvas transform set in Player, this maps correctly
    this.ctx.putImageData(id, 0, 0);
  }
}
