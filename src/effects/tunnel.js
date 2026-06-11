import Effect from '../effect.js';

export default class Tunnel extends Effect{
  constructor(ctx, canvas){ super(ctx, canvas); this.name = 'Sine Tunnel'; this.offset = 0; }
  start(){ this.offset = 0; }
  render(t, dt){
    const ctx = this.ctx; const W = this.w; const H = this.h;
    ctx.fillStyle = '#000'; ctx.fillRect(0,0,W,H);
    this.offset += dt*0.002;
    const rings = 60;
    for(let i=0;i<rings;i++){
      const z = i / rings;
      const radius = (1 - z) * Math.min(W,H) * 0.6;
      const angle = t/400 + i*0.3;
      const col = `hsl(${(i*10 + t/20)%360} 80% ${20 + (1-z)*60}%)`;
      ctx.strokeStyle = col; ctx.lineWidth = Math.max(1, (1-z)*8);
      ctx.beginPath(); ctx.arc(W/2,H/2,radius,0,Math.PI*2); ctx.stroke();
    }
  }
}
