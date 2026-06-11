// Player: manages registry, lifecycle, and high-DPI resizing
export class Player {
  constructor(canvas){
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.registry = []; // {name, cls}
    this.current = null;
    this.currentIndex = -1;
    this.playing = false;
    this.raf = null;
    this.lastT = 0;
    this.onChange = null; // callback(name, index)

    // last known CSS size and devicePixelRatio
    this.cssWidth = canvas.clientWidth || canvas.width;
    this.cssHeight = canvas.clientHeight || canvas.height;
    this.dpr = window.devicePixelRatio || 1;
  }

  // Validate registration and avoid duplicate names
  register(name, cls){
    if(typeof name !== 'string' || !name) throw new Error('register: name must be a non-empty string');
    if(typeof cls !== 'function') throw new Error('register: cls must be a constructor (class)');
    if(this.registry.some(r => r.name === name)){
      console.warn(`Player.register: duplicate effect name '${name}', appending nevertheless`);
    }
    this.registry.push({ name, cls });
  }

  createInstance(index){
    const entry = this.registry[index];
    if(!entry) return null;
    // instantiate with (ctx, canvas) for backward compatibility
    const inst = new entry.cls(this.ctx, this.canvas);
    if(typeof inst.resize === 'function') inst.resize(this.cssWidth, this.cssHeight, this.dpr);
    return inst;
  }

  play(index = 0){
    if(this.registry.length === 0) return;
    if(index < 0) index = this.registry.length - 1;
    if(index >= this.registry.length) index = 0;
    if(this.current && typeof this.current.stop === 'function') this.current.stop();
    this.currentIndex = index;
    this.current = this.createInstance(index);
    if(this.current && typeof this.current.start === 'function') this.current.start();
    this.playing = true;
    this.lastT = performance.now();
    this.loop();
    if(this.onChange) this.onChange(this.registry[this.currentIndex].name, this.currentIndex);
  }

  stop(){
    this.playing = false;
    if(this.raf) cancelAnimationFrame(this.raf);
    this.raf = null;
    if(this.current && typeof this.current.stop === 'function') this.current.stop();
  }

  loop(){
    this.raf = requestAnimationFrame((t)=>{
      const dt = t - this.lastT; this.lastT = t;
      if(this.current && typeof this.current.render === 'function'){
        try {
          this.current.render(t, dt);
        } catch (err) {
          console.error('Effect render error:', err);
          // stop on uncaught errors to avoid spamming
          this.stop();
        }
      }
      if(this.playing) this.loop();
    });
  }

  next(){ this.play((this.currentIndex+1) % this.registry.length); }
  prev(){ this.play((this.currentIndex-1+this.registry.length) % this.registry.length); }

  // Resize takes care of devicePixelRatio and informs current effect
  resize(){
    const rect = this.canvas.getBoundingClientRect();
    const cssW = Math.floor(rect.width) || this.cssWidth;
    const cssH = Math.floor(rect.height) || this.cssHeight;
    const dpr = window.devicePixelRatio || 1;
    this.cssWidth = cssW; this.cssHeight = cssH; this.dpr = dpr;

    // set canvas backing store to device pixels, but keep CSS size
    this.canvas.width = Math.max(1, Math.floor(cssW * dpr));
    this.canvas.height = Math.max(1, Math.floor(cssH * dpr));
    this.canvas.style.width = cssW + 'px';
    this.canvas.style.height = cssH + 'px';

    // set transform so drawing coordinates are in CSS pixels for effect authors
    const ctx = this.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if(this.current && typeof this.current.resize === 'function'){
      try{ this.current.resize(cssW, cssH, dpr); }
      catch(err){ console.error('Effect resize error:', err); }
    }
  }
}

export default Player;
