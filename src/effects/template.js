// Template effect for third-party authors
import Effect from '../effect.js';

export default class TemplateEffect extends Effect {
  constructor(ctx, canvas){
    super(ctx, canvas);
    this.name = 'Template Effect';
  }

  start(){
    // initialize state
  }

  resize(w,h,dpr){
    // called with CSS width/height and devicePixelRatio
    super.resize && super.resize(w,h,dpr);
  }

  render(t, dt){
    // draw using this.ctx; coordinates are in CSS pixels
    const ctx = this.ctx;
    ctx.fillStyle = '#000';
    ctx.fillRect(0,0,this.w,this.h);
    // put visuals here
  }
}
