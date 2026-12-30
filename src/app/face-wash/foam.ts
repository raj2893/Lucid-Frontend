// Soap foam, drawn live with WebGL. No library needed.
// A small grid ("mask") says how much foam there is at each spot. Every
// bubble looks at the grid under its own centre, so bubbles grow and pop
// one by one instead of fading like a picture.

const VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

const FRAG = `
precision highp float;
uniform vec2 R; uniform float K; uniform float B; uniform sampler2D M;
vec3 h3(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
float cov(vec2 p){return texture2D(M,p/R).r;}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
  float here=cov(p);
  float best=-1.; vec3 n=vec3(0.,0.,1.); float tint=0.;
  for(int l=0;l<4;l++){
    float s=l==0?92.:l==1?46.:l==2?25.:14.; s*=K;
    float keep=l==0?.30:l==1?.62:1.;
    vec2 id=floor(p/s);
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 g=id+vec2(float(i),float(j)); vec3 h=h3(g+float(l)*57.3+3.);
      if(h.z>keep)continue;
      vec2 c=(g+.5+(h.xy-.5)*.72)*s;
      float th=.10+.62*fract(h.x*7.7+h.y*3.1);
      float r=s*(.30+.26*h.y)*smoothstep(th-.10,th+.10,cov(c));
      vec2 d=p-c; float dd=dot(d,d);
      if(dd<r*r){float z=sqrt(r*r-dd); float top=z+r*.35; if(top>best){best=top;n=vec3(d,z)/r;tint=h.x;}}
    }
  }
  float solid=smoothstep(.42,.80,here);
  float l=max(0.,dot(n,normalize(vec3(-.42,-.62,.66))));
  float sp=pow(max(0.,dot(n,normalize(vec3(-.30,-.46,.84)))),90.);
  float sp2=pow(max(0.,dot(n,normalize(vec3(.42,.50,.76)))),40.);
  float rim=pow(1.-n.z,2.2);
  vec3 film=.5+.5*cos(6.283*(vec3(0.,.33,.67)+n.z*1.3+tint));
  vec3 white=mix(vec3(.72,.82,.89),vec3(1.),smoothstep(.10,.85,l)); white=mix(white,vec3(.60,.74,.83),rim*.55);
  white+=film*rim*.10; white+=sp*.6;
  vec3 black=mix(vec3(.012,.014,.016),vec3(.17,.175,.18),pow(l,1.5)); black+=vec3(.30,.31,.33)*rim*.55+film*rim*.07+sp*.85+sp2*.12;
  vec3 col=mix(white,black,B);
  float a=0.;
  if(best>0.){a=mix(.10+.80*rim+sp*.9+sp2*.4,1.,solid);}
  else{a=solid; col=mix(vec3(.80,.88,.93),vec3(.03,.032,.035),B);}
  a=clamp(a,0.,1.);
  gl_FragColor=vec4(clamp(col,0.,1.)*a,a);
}`;

export interface Foam {
  draw(mask: Uint8Array, w: number, h: number): void;
  resize(scale: number): void;
  destroy(): void;
}

export function createFoam(canvas: HTMLCanvasElement, black: boolean): Foam | null {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true });
  if (!gl) return null;
  const compile = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = compile(gl.VERTEX_SHADER, VERT);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG);
  const prog = gl.createProgram();
  if (!vs || !fs || !prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  for (const [k, v] of [
    [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE],
    [gl.TEXTURE_MIN_FILTER, gl.LINEAR],
    [gl.TEXTURE_MAG_FILTER, gl.LINEAR],
  ]) {
    gl.texParameteri(gl.TEXTURE_2D, k, v);
  }
  const uR = gl.getUniformLocation(prog, 'R');
  const uK = gl.getUniformLocation(prog, 'K');
  gl.uniform1f(gl.getUniformLocation(prog, 'B'), black ? 1 : 0);

  return {
    resize(scale) {
      const w = Math.max(1, Math.round(canvas.clientWidth * scale));
      const h = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== w) canvas.width = w;
      if (canvas.height !== h) canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uR, w, h);
      gl.uniform1f(uK, scale * (canvas.clientWidth < 700 ? 0.72 : 1));
    },
    draw(mask, w, h) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, w, h, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, mask);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy() {
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}

/** Smooth random line, used for drips. */
export function wobble(x: number, seed: number) {
  return (
    0.5 +
    0.24 * Math.sin(x * 9.1 + seed) +
    0.16 * Math.sin(x * 21.7 + seed * 2.3) +
    0.1 * Math.sin(x * 43.3 + seed * 4.1)
  );
}
