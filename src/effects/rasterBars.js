import Effect from '../effect.js';

export default class RasterBars extends Effect{
  constructor(ctx, canvas){ super(ctx, canvas); this.name = 'Raster Bars'; this.palette = []; }
  start(){
    this.offset = 0;
    for(let i=0;i<256;i++){
      const r = Math.floor(128+128*Math.sin((i/256)*Math.PI*2));
      const g = Math.floor(128+128*Math.sin((i/256)*Math.PI*2 + 2));
      const b = Math.floor(128+128*Math.sin((i/256)*Math.PI*2 + 4));
      this.palette[i] = `rgb(${r},${g},${b})`;
    }
  }
  render(t, dt){
    this.offset += dt*0.02;
    const barCount = 12;
    const ctx = this.ctx; const W = this.w; const H = this.h;
    for(let i=0;i<barCount;i++){
      const y = Math.floor((i/barCount)*H + Math.sin(t/700 + i)*20);
      ctx.fillStyle = this.palette[(i*16 + Math.floor(this.offset)) & 255];
      ctx.fillRect(0, y, W, Math.max(8, Math.floor(H/barCount)+2));
    }
  }
}
