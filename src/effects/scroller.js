import Effect from '../effect.js';

export default class Scroller extends Effect{
  constructor(ctx, canvas){ super(ctx, canvas); this.name = 'Sine Scroller'; this.font = '24px monospace'; }
  start(){
    this.text = '  WELCOME TO THE MEGADEMO PLAYER  -  AMIGA-STYLE SCROLLER DEMO  -  ENJOY THE SHOW  ';
    this.pos = 0;
  }
  render(t, dt){
    const ctx = this.ctx; const W = this.w; const H = this.h;
    ctx.fillStyle = '#001';
    ctx.fillRect(0, H - 80, W, 80);
    ctx.font = this.font; ctx.textBaseline = 'middle';
    const spacing = 18;
    const yBase = H - 40;
    this.pos += dt * 0.05;
    const str = (this.text + this.text).slice(Math.floor(this.pos%this.text.length))+this.text;
    for(let i=0;i<str.length;i++){
      const x = W - ((i*spacing) - (this.pos%spacing)) - 60;
      const y = yBase + Math.sin((i/2) * 0.6 + t/300) * 18;
      const hue = (i*7 + t/20) % 360;
      ctx.fillStyle = `hsl(${hue} 80% 60%)`;
      ctx.fillText(str[i], x, y);
    }
  }
}
