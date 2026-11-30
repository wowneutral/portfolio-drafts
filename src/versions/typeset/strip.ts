// Ported from codrops/SeamTransitions (MIT), js/gl/Strip.js. The WebGL code is
// the authors'; re-pointed only so the hero "photograph" is his poster canvas,
// the paper colour is passed in, and it can be torn down when the route leaves.
//
// A WebGL 2 canvas filling the seam box: `above` px up into the hero and
// `below` px down into the white page. It runs one fragment shader over the
// whole box. Every shader gets, in CSS px with y going down from the canvas's top:
//   uSize, uEdge, uTravel, uProgress, uVelocity, uHero, uHeroBox, uVeil, uHeroSpan, uPaper
// plus any `uniforms` the seam passes and any `textures`.

import { header } from './glsl';
import type { Seam } from './seam';

const vertex = `#version 300 es
uniform vec2 uSize;
out vec2 vPx;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2)); // one triangle over the canvas
  vPx = vec2(p.x, 1.0 - p.y) * uSize;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

type Uniform = number | number[];
type Source = () => TexImageSource;
type Options = {
  above: () => number;
  below: () => number;
  fragment: string;
  uniforms?: Record<string, Uniform>;
  textures?: Record<string, Source>;
  dpr?: number;
};

export default class Strip {
  seam: Seam;
  above: () => number;
  below: () => number;
  textures: Record<string, Source>;
  maxDpr: number;
  uniforms: Record<string, Uniform>;
  canvas: HTMLCanvasElement;
  gl: WebGL2RenderingContext;
  program: WebGLProgram;
  heroTexture: WebGLTexture;
  locations: Record<string, WebGLUniformLocation | null> = {};
  size: [number, number] = [0, 0];
  onResize: () => void;

  constructor(seam: Seam, { above, below, fragment, uniforms = {}, textures = {}, dpr = 1.5 }: Options) {
    this.seam = seam;
    this.above = above; // functions, so they follow the window's size
    this.below = below;
    this.textures = textures;
    this.maxDpr = dpr;
    this.uniforms = { uTravel: 0, uProgress: 0, uVelocity: 0, uPaper: seam.paper, ...uniforms };

    this.canvas = document.createElement('canvas');
    const gl = this.canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false });
    if (!gl) throw new Error('WebGL 2 is not available');
    this.gl = gl;
    seam.el.append(this.canvas);

    this.program = this.compile(vertex, header + fragment);
    gl.useProgram(this.program);

    // The hero's poster.
    gl.activeTexture(gl.TEXTURE0);
    this.heroTexture = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.heroTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.uniform1i(gl.getUniformLocation(this.program, 'uHero'), 0);

    // The seam's own textures, on the units after it.
    Object.keys(textures).forEach((name, i) => {
      gl.activeTexture(gl.TEXTURE1 + i);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(gl.getUniformLocation(this.program, name), i + 1);
    });

    gl.disable(gl.DEPTH_TEST);
    this.resize();
    this.onResize = () => {
      this.resize();
      this.render();
    };
    addEventListener('resize', this.onResize);
  }

  compile(vs: string, fs: string) {
    const gl = this.gl;
    const shader = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader');
      return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vs));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'program');
    return program;
  }

  // The box's size, and where the poster is drawn in it, from the hero's
  // top, which is (hero height − above) over the canvas's top.
  resize() {
    const above = Math.round(this.above());
    const below = Math.round(this.below());
    this.seam.el.style.setProperty('--above', `${above}px`);
    this.seam.el.style.setProperty('--below', `${below}px`);
    const width = this.seam.el.clientWidth;
    const height = above + below;
    const dpr = Math.min(this.maxDpr, devicePixelRatio || 1);
    this.canvas.width = Math.max(1, Math.round(width * dpr));
    this.canvas.height = Math.max(1, Math.round(height * dpr));
    this.size = [width, height];

    const hero = this.seam.hero.offsetHeight;
    const box = this.seam.photo.box();
    this.uniforms.uHeroBox = [box.x, box.y - (hero - above), box.width, box.height];
    this.uniforms.uHeroSpan = [above - hero, hero];
    this.uniforms.uVeil = [...this.seam.veil];
    this.uniforms.uSize = this.size;
    this.uniforms.uEdge = above;

    const gl = this.gl;
    // The poster is drawn again for the new size, so it goes up again too.
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.heroTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this.seam.img);
    gl.generateMipmap(gl.TEXTURE_2D);
    Object.values(this.textures).forEach((source, i) => {
      gl.activeTexture(gl.TEXTURE1 + i);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source());
    });
  }

  set(values: Record<string, Uniform>) {
    Object.assign(this.uniforms, values);
  }

  render() {
    const gl = this.gl;
    this.uniforms.uTravel = this.seam.travel;
    this.uniforms.uProgress = this.seam.progress;
    this.uniforms.uVelocity = this.seam.velocity;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.useProgram(this.program);
    for (const [name, value] of Object.entries(this.uniforms)) {
      const at = name in this.locations ? this.locations[name] : (this.locations[name] = gl.getUniformLocation(this.program, name));
      if (at === null) continue;
      if (typeof value === 'number') gl.uniform1f(at, value);
      else if (value.length === 2) gl.uniform2fv(at, value);
      else if (value.length === 3) gl.uniform3fv(at, value);
      else gl.uniform4fv(at, value);
    }
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  destroy() {
    removeEventListener('resize', this.onResize);
    this.gl.getExtension('WEBGL_lose_context')?.loseContext();
    this.canvas.remove();
  }
}
