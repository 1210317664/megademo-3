import Effect from '../effect.js';

export default class Starfield extends Effect{
  constructor(ctx, canvas){ super(ctx, canvas); this.name = 'Starfield'; }
  start(){
    const W = this.w, H = this.h;
    this.stars = [];
    for(let i=0;i<400;i++){
      this.stars.push({
        x: Math.random()*W - W/2,
        y: Math.random()*H - H/2,
        z: Math.random()*W,
        speed: 0.2 + Math.random()*1.2
      });
    }
  }
  render(t, dt){
    const ctx = this.ctx; const W = this.w; const H = this.h;
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(0,0,W,H);
    ctx.save();
    ctx.translate(W/2,H/2);
    for(const s of this.stars){
      s.z -= s.speed * (dt/16);
      if(s.z <= 1){ s.x = Math.random()*W - W/2; s.y = Math.random()*H - H/2; s.z = W; }
      const k = 150 / s.z;
      const sx = s.x * k;
      const sy = s.y * k;
      const size = Math.max(0.5, (1 - s.z / W) * 3);
      const shade = Math.min(255, 200 + (1 - s.z/W)*55);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(sx,sy,size,size);
    }
    ctx.restore();
  }
}
