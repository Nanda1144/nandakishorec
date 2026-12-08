import { midnightBlue } from "../../../data/portfolioThemes";
import {
  baseVertex,
  splatShader,
  advectionShader,
  divergenceShader,
  curlShader,
  vorticityShader,
  pressureShader,
  gradientSubtractShader,
  displayShader,
} from "./shaders";

const PALETTE = midnightBlue.fluid.palette;

const PRESSURE_ITERATIONS = 20;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export default class FluidSimulation {
  constructor(canvas, { reducedMotion = false } = {}) {
    this.canvas = canvas;
    this.reducedMotion = reducedMotion;
    this.supported = false;
    this.disposed = false;
    this.running = false;
    this.paused = false;
    this.raf = 0;
    this.programs = [];
    this.textures = [];
    this.framebuffers = [];

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      depth: false,
      stencil: false,
      antialias: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
      powerPreference: "high-performance",
    });

    if (!gl) return;
    this.gl = gl;

    const colorBufferFloat = gl.getExtension("EXT_color_buffer_float");
    if (!colorBufferFloat) return;

    try {
      this.setup();
      this.supported = true;
      if (!this.reducedMotion) this.start();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.warn("Fluid simulation could not start:", error);
      }
      this.supported = false;
      this.dispose();
    }
  }

  setup() {
    const gl = this.gl;

    gl.disable(gl.DEPTH_TEST);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.BLEND);

    this.splat = this.createProgram(splatShader);
    this.advection = this.createProgram(advectionShader);
    this.divergence = this.createProgram(divergenceShader);
    this.curl = this.createProgram(curlShader);
    this.vorticity = this.createProgram(vorticityShader);
    this.pressure = this.createProgram(pressureShader);
    this.gradient = this.createProgram(gradientSubtractShader);
    this.display = this.createProgram(displayShader);

    this.quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    this.cssWidth = 0;
    this.cssHeight = 0;
    this.splatQueue = [];
    this.colorIndex = 0;
    this.autoTimer = 1.2;
    this.burstTimer = 2.5 + Math.random() * 3.5;
    this.autoDir = Math.random() > 0.5 ? 1 : -1;
    this.emitterX = 0.2 + Math.random() * 0.6;
    this.time = 0;

    this.sizeCanvas();

    this.velocity = null;
    this.dye = null;
    this.pressureField = null;
    this.divergenceField = null;
    this.curlField = null;

    this.initFramebuffers();
    this.seed();
    this.step(1 / 60);
    this.render();
  }

  sizeCanvas() {
    const width = this.canvas.clientWidth || window.innerWidth;
    const height = this.canvas.clientHeight || window.innerHeight;
    const dpr = clamp(window.devicePixelRatio || 1, 1, 2);

    this.cssWidth = width;
    this.cssHeight = height;
    this.canvas.width = Math.max(1, Math.floor(width * dpr));
    this.canvas.height = Math.max(1, Math.floor(height * dpr));
  }

  getResolution(base) {
    const aspect = this.canvas.width / this.canvas.height;
    if (aspect >= 1) {
      return { width: Math.round(base * aspect), height: base };
    }
    return { width: base, height: Math.round(base / aspect) };
  }

  simResolution() {
    return window.innerWidth < 720 ? 96 : 128;
  }

  dyeResolution() {
    if (window.innerWidth < 720) return 320;
    if (window.innerWidth < 1200) return 480;
    return 600;
  }

  initFramebuffers() {
    const gl = this.gl;

    this.disposeFramebuffers();

    const simRes = this.getResolution(this.simResolution());
    const dyeRes = this.getResolution(this.dyeResolution());
    const internalFormat = gl.RGBA16F;
    const format = gl.RGBA;
    const type = gl.HALF_FLOAT;
    const filter = gl.LINEAR;

    this.velocity = this.createDoubleFBO(
      simRes.width,
      simRes.height,
      internalFormat,
      format,
      type,
      filter
    );
    this.dye = this.createDoubleFBO(
      dyeRes.width,
      dyeRes.height,
      internalFormat,
      format,
      type,
      filter
    );
    this.pressureField = this.createDoubleFBO(
      simRes.width,
      simRes.height,
      internalFormat,
      format,
      type,
      gl.NEAREST
    );
    this.divergenceField = this.createFBO(
      simRes.width,
      simRes.height,
      internalFormat,
      format,
      type,
      gl.NEAREST
    );
    this.curlField = this.createFBO(
      simRes.width,
      simRes.height,
      internalFormat,
      format,
      type,
      gl.NEAREST
    );
  }

  createFBO(width, height, internalFormat, format, type, filter) {
    const gl = this.gl;
    const texture = gl.createTexture();

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      internalFormat,
      width,
      height,
      0,
      format,
      type,
      null
    );

    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      texture,
      0
    );

    const status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    if (status !== gl.FRAMEBUFFER_COMPLETE) {
      throw new Error("Incomplete framebuffer for fluid simulation");
    }

    gl.viewport(0, 0, width, height);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    this.textures.push(texture);
    this.framebuffers.push(fbo);

    return {
      texture,
      fbo,
      width,
      height,
      texelSizeX: 1 / width,
      texelSizeY: 1 / height,
      attach(unit) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        return unit;
      },
    };
  }

  createDoubleFBO(width, height, internalFormat, format, type, filter) {
    let read = this.createFBO(width, height, internalFormat, format, type, filter);
    let write = this.createFBO(width, height, internalFormat, format, type, filter);

    return {
      width,
      height,
      texelSizeX: 1 / width,
      texelSizeY: 1 / height,
      get read() {
        return read;
      },
      get write() {
        return write;
      },
      swap() {
        const temp = read;
        read = write;
        write = temp;
      },
    };
  }

  disposeFramebuffers() {
    const gl = this.gl;
    if (!gl) return;

    this.framebuffers.forEach((fbo) => gl.deleteFramebuffer(fbo));
    this.textures.forEach((texture) => gl.deleteTexture(texture));
    this.framebuffers = [];
    this.textures = [];
  }

  compileShader(type, source) {
    const gl = this.gl;
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);

    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(log || "Shader compilation failed");
    }

    return shader;
  }

  createProgram(fragmentSource) {
    const gl = this.gl;
    const vertexShader = this.compileShader(gl.VERTEX_SHADER, baseVertex);
    const fragmentShader = this.compileShader(gl.FRAGMENT_SHADER, fragmentSource);

    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.bindAttribLocation(program, 0, "aPosition");
    gl.linkProgram(program);

    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(program);
      gl.deleteProgram(program);
      throw new Error(log || "Program linking failed");
    }

    const uniforms = {};
    const uniformCount = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < uniformCount; i += 1) {
      const name = gl.getActiveUniform(program, i).name;
      uniforms[name] = gl.getUniformLocation(program, name);
    }

    this.programs.push(program);

    return {
      program,
      uniforms,
      bind() {
        gl.useProgram(program);
      },
    };
  }

  blit(target) {
    const gl = this.gl;
    if (target) {
      gl.viewport(0, 0, target.width, target.height);
      gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
    } else {
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  seed() {
    for (let i = 0; i < 4; i += 1) {
      const x = 0.1 + Math.random() * 0.8;
      const y = 0.14 + Math.random() * 0.72;
      const direction = Math.random() > 0.5 ? 1 : -1;
      const speed = 12 + Math.random() * 14;
      this.ribbonSplat(
        x,
        y,
        direction * speed,
        (Math.random() - 0.5) * 12,
        PALETTE[i % PALETTE.length],
        0.0012 + Math.random() * 0.0006,
        0.26 + Math.random() * 0.08
      );
    }
  }

  ribbonSplat(x, y, dx, dy, color, radius, intensity) {
    const segments = 6;
    const speed = Math.hypot(dx, dy) || 1;
    const dirX = dx / speed;
    const dirY = dy / speed;
    const perpX = -dirY;
    const perpY = dirX;
    const length = 0.07 + Math.random() * 0.06;
    const bend = (Math.random() - 0.5) * 0.03;

    for (let i = 0; i < segments; i += 1) {
      const t = i / (segments - 1);
      const offset = (1 - t) * length;
      const curl = Math.sin(t * Math.PI * 1.5 + Math.random() * 0.3) * bend;
      const shade = i % 3 === 0 ? this.nextColor() : color;
      this.queueSplat(
        x - dirX * offset + perpX * curl,
        y - dirY * offset + perpY * curl,
        dx * (0.7 + 0.3 * t),
        dy * (0.7 + 0.3 * t),
        shade,
        radius * (0.58 + 0.45 * t),
        intensity * (0.38 + 0.62 * t)
      );
    }
  }

  nextColor() {
    this.colorIndex = (this.colorIndex + 1) % PALETTE.length;
    return PALETTE[this.colorIndex];
  }

  queueSplat(x, y, dx, dy, color, radius, intensity) {
    if (this.splatQueue.length > 80) this.splatQueue.shift();
    this.splatQueue.push({ x, y, dx, dy, color, radius, intensity });
  }

  pointerSplat(x, y, dx, dy) {
    this.queueSplat(
      x,
      y,
      dx,
      dy,
      this.nextColor(),
      0.0011 + Math.random() * 0.0009,
      0.18 + Math.random() * 0.08
    );
  }

  burst(x, y) {
    const count = 10;
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const speed = 100 + Math.random() * 90;
      this.queueSplat(
        x,
        y,
        Math.cos(angle) * speed,
        Math.sin(angle) * speed,
        PALETTE[(this.colorIndex + i) % PALETTE.length],
        0.003 + Math.random() * 0.004,
        0.24 + Math.random() * 0.1
      );
    }
    this.queueSplat(x, y, 0, 0, PALETTE[5], 0.026, 0.22);
  }

  ambientBurst() {
    const x = 0.16 + Math.random() * 0.68;
    const y = 0.18 + Math.random() * 0.64;
    const count = 6 + Math.floor(Math.random() * 3);
    const speed = 24 + Math.random() * 30;
    const color = this.nextColor();

    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.6;
      this.queueSplat(
        x,
        y,
        Math.cos(angle) * speed * (0.7 + Math.random() * 0.5),
        Math.sin(angle) * speed * (0.7 + Math.random() * 0.5),
        i % 3 === 0 ? this.nextColor() : color,
        0.003 + Math.random() * 0.0035,
        0.11 + Math.random() * 0.07
      );
    }

    this.queueSplat(x, y, 0, 0, PALETTE[5], 0.018 + Math.random() * 0.018, 0.07);
  }

  autoSplats(dt) {
    if (this.reducedMotion) return;

    this.time += dt;
    this.autoTimer -= dt;
    this.burstTimer -= dt;

    if (this.burstTimer <= 0) {
      this.ambientBurst();
      this.burstTimer = 4 + Math.random() * 5;
    }

    if (this.autoTimer > 0) return;

    this.autoTimer = 1.2 + Math.random() * 1;

    if (Math.random() < 0.25) {
      this.emitterX = 0.15 + Math.random() * 0.7;
      this.autoDir = Math.random() > 0.5 ? 1 : -1;
    } else {
      this.emitterX += this.autoDir * (0.018 + Math.random() * 0.017);
    }

    if (this.emitterX > 0.86) {
      this.emitterX = 0.86;
      this.autoDir = -1;
    } else if (this.emitterX < 0.14) {
      this.emitterX = 0.14;
      this.autoDir = 1;
    }

    const y = clamp(
      0.5 + Math.sin(this.time * 0.3) * 0.2 + (Math.random() - 0.5) * 0.34,
      0.12,
      0.88
    );

    const speed = 8 + Math.random() * 8;
    const dx = this.autoDir * speed;
    const dy = (Math.random() - 0.5) * 8 + Math.sin(this.time * 0.4) * 5;
    const color = this.nextColor();
    const radius = 0.0011 + Math.random() * 0.0008;

    this.ribbonSplat(this.emitterX, y, dx, dy, color, radius, 0.22 + Math.random() * 0.08);

    this.queueSplat(
      this.emitterX - (dx / (speed || 1)) * 0.02,
      y - (dy / (speed || 1)) * 0.02,
      dx * 0.4,
      dy * 0.4,
      color,
      radius * 3.2,
      0.05 + Math.random() * 0.03
    );

    if (Math.random() < 0.4) {
      const x = 0.1 + Math.random() * 0.8;
      const y2 = 0.12 + Math.random() * 0.76;
      const dir = Math.random() > 0.5 ? 1 : -1;
      this.queueSplat(
        x,
        y2,
        dir * (12 + Math.random() * 18),
        (Math.random() - 0.5) * 16,
        this.nextColor(),
        0.0009 + Math.random() * 0.0007,
        0.14 + Math.random() * 0.06
      );
    }

    if (Math.random() < 0.12) {
      this.queueSplat(
        0.08 + Math.random() * 0.84,
        0.1 + Math.random() * 0.8,
        (Math.random() - 0.5) * 16,
        (Math.random() - 0.5) * 16,
        this.nextColor(),
        0.003 + Math.random() * 0.003,
        0.15 + Math.random() * 0.08
      );
    }
  }

  processSplats() {
    if (!this.splatQueue.length) return;

    const gl = this.gl;
    const splat = this.splat;
    splat.bind();
    gl.uniform1f(splat.uniforms.aspectRatio, this.canvas.width / this.canvas.height);

    const batch = this.running ? Math.min(this.splatQueue.length, 10) : this.splatQueue.length;
    for (let index = 0; index < batch; index += 1) {
      const item = this.splatQueue.shift();
      gl.uniform1i(splat.uniforms.uTarget, this.velocity.read.attach(0));
      gl.uniform2f(splat.uniforms.point, item.x, item.y);
      gl.uniform2f(splat.uniforms.uDir, item.dx, item.dy);
      gl.uniform3f(splat.uniforms.color, item.dx, item.dy, 0);
      gl.uniform1f(splat.uniforms.radius, item.radius);
      this.blit(this.velocity.write);
      this.velocity.swap();

      const [r, g, b] = item.color;
      gl.uniform1i(splat.uniforms.uTarget, this.dye.read.attach(0));
      gl.uniform3f(
        splat.uniforms.color,
        r * item.intensity,
        g * item.intensity,
        b * item.intensity
      );
      gl.uniform1f(splat.uniforms.radius, item.radius);
      this.blit(this.dye.write);
      this.dye.swap();
    }
  }

  step(dt) {
    const gl = this.gl;
    gl.disable(gl.BLEND);

    this.processSplats();

    this.curl.bind();
    gl.uniform2f(this.curl.uniforms.texelSize, this.velocity.texelSizeX, this.velocity.texelSizeY);
    gl.uniform1i(this.curl.uniforms.uVelocity, this.velocity.read.attach(0));
    this.blit(this.curlField);

    this.vorticity.bind();
    gl.uniform2f(
      this.vorticity.uniforms.texelSize,
      this.velocity.texelSizeX,
      this.velocity.texelSizeY
    );
    gl.uniform1i(this.vorticity.uniforms.uVelocity, this.velocity.read.attach(0));
    gl.uniform1i(this.vorticity.uniforms.uCurl, this.curlField.attach(1));
    gl.uniform1f(this.vorticity.uniforms.curl, 18);
    gl.uniform1f(this.vorticity.uniforms.dt, dt);
    this.blit(this.velocity.write);
    this.velocity.swap();

    this.divergence.bind();
    gl.uniform2f(
      this.divergence.uniforms.texelSize,
      this.velocity.texelSizeX,
      this.velocity.texelSizeY
    );
    gl.uniform1i(this.divergence.uniforms.uVelocity, this.velocity.read.attach(0));
    this.blit(this.divergenceField);

    gl.bindFramebuffer(gl.FRAMEBUFFER, this.pressureField.read.fbo);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);

    this.pressure.bind();
    gl.uniform2f(
      this.pressure.uniforms.texelSize,
      this.velocity.texelSizeX,
      this.velocity.texelSizeY
    );
    gl.uniform1i(this.pressure.uniforms.uDivergence, this.divergenceField.attach(0));
    for (let i = 0; i < PRESSURE_ITERATIONS; i += 1) {
      gl.uniform1i(this.pressure.uniforms.uPressure, this.pressureField.read.attach(1));
      this.blit(this.pressureField.write);
      this.pressureField.swap();
    }

    this.gradient.bind();
    gl.uniform2f(
      this.gradient.uniforms.texelSize,
      this.velocity.texelSizeX,
      this.velocity.texelSizeY
    );
    gl.uniform1i(this.gradient.uniforms.uPressure, this.pressureField.read.attach(0));
    gl.uniform1i(this.gradient.uniforms.uVelocity, this.velocity.read.attach(1));
    this.blit(this.velocity.write);
    this.velocity.swap();

    this.advection.bind();
    gl.uniform2f(
      this.advection.uniforms.texelSize,
      this.velocity.texelSizeX,
      this.velocity.texelSizeY
    );
    gl.uniform1f(this.advection.uniforms.dt, dt);
    gl.uniform1i(this.advection.uniforms.uVelocity, this.velocity.read.attach(0));
    gl.uniform1i(this.advection.uniforms.uSource, this.velocity.read.attach(0));
    gl.uniform1f(this.advection.uniforms.dissipation, 0.12);
    this.blit(this.velocity.write);
    this.velocity.swap();

    gl.uniform1i(this.advection.uniforms.uVelocity, this.velocity.read.attach(0));
    gl.uniform1i(this.advection.uniforms.uSource, this.dye.read.attach(1));
    gl.uniform1f(this.advection.uniforms.dissipation, 0.16);
    this.blit(this.dye.write);
    this.dye.swap();
  }

  render() {
    const gl = this.gl;
    gl.disable(gl.BLEND);
    this.display.bind();
    gl.uniform1i(this.display.uniforms.uTexture, this.dye.read.attach(0));
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  start() {
    if (!this.supported || this.disposed || this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.loop = this.loop.bind(this);
    this.raf = requestAnimationFrame(this.loop);
  }

  stop() {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  loop(now) {
    if (!this.running || this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);

    if (this.paused || document.hidden) {
      this.lastTime = now;
      return;
    }

    let dt = (now - this.lastTime) / 1000;
    this.lastTime = now;
    if (!Number.isFinite(dt) || dt <= 0) dt = 1 / 60;
    dt = Math.min(dt, 1 / 30);

    this.autoSplats(dt);
    this.step(dt);
    this.render();
  }

  setPaused(paused) {
    this.paused = paused;
    if (!paused) this.lastTime = performance.now();
  }

  resize() {
    if (!this.supported || this.disposed) return;

    const width = this.canvas.clientWidth || window.innerWidth;
    const height = this.canvas.clientHeight || window.innerHeight;

    if (!width || !height) return;
    if (width === this.cssWidth && height === this.cssHeight) return;

    this.sizeCanvas();
    this.initFramebuffers();
    this.seed();
    this.step(1 / 60);
    this.render();
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.stop();

    const gl = this.gl;
    if (!gl) return;

    try {
      this.disposeFramebuffers();
      this.programs.forEach((program) => gl.deleteProgram(program));
      if (this.quad) gl.deleteBuffer(this.quad);
      this.programs = [];
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.warn("Fluid cleanup issue:", error);
      }
    }
  }
}
