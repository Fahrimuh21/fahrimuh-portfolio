export function makeRng(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

export function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255)
}

export function slatCanvas(canvas, layers, { bg = '#080d17', fill = '#eef4ff' } = {}) {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false
  })
  if (!gl) return null

  gl.enable(gl.BLEND)
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA)

  const vsSrc = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `

  const fsSrc = `
    precision mediump float;
    uniform sampler2D u_tex;
    uniform vec2 u_res;
    uniform vec4 u_rect;
    uniform vec2 u_grid;
    uniform vec2 u_texSize;
    uniform float u_gamma;
    uniform float u_bp;
    uniform float u_wp;
    uniform float u_thresh;
    uniform float u_minW;
    uniform float u_maxW;
    uniform float u_cut;
    uniform float u_fade;
    uniform float u_flipX;
    uniform float u_flipY;
    uniform vec3 u_bg;
    uniform vec3 u_fill;
    uniform float u_bgOp;
    uniform float u_fillOp;

    bool validTexel(vec2 uv) {
      vec4 c = texture2D(u_tex, uv);
      if (c.a < 0.01) return false;
      if (c.r < u_cut && c.g < u_cut && c.b < u_cut) return false;
      return true;
    }

    void main() {
      vec2 px = gl_FragCoord.xy;
      if (px.x < u_rect.x || px.x > u_rect.x + u_rect.z ||
          px.y < u_rect.y || px.y > u_rect.y + u_rect.w) {
        discard;
      }

      vec2 lc = vec2(
        (px.x - u_rect.x) / u_rect.z,
        1.0 - (px.y - u_rect.y) / u_rect.w
      );

      vec2 ci = floor(lc * u_grid);
      vec2 cc0 = (ci + 0.5) / u_grid;
      vec2 sampleUv = vec2(
        u_flipX > 0.5 ? 1.0 - cc0.x : cc0.x,
        u_flipY > 0.5 ? 1.0 - cc0.y : cc0.y
      );

      if (!validTexel(sampleUv)) discard;

      vec2 stepUv = 1.0 / u_texSize;
      for (int dx = -1; dx <= 1; dx++) {
        for (int dy = -1; dy <= 1; dy++) {
          if (dx == 0 && dy == 0) continue;
          if (!validTexel(sampleUv + vec2(float(dx), float(dy)) * stepUv)) discard;
        }
      }

      vec4 tex = texture2D(u_tex, sampleUv);
      vec3 rgb = pow(tex.rgb, vec3(u_gamma));
      float denom = max(abs(u_wp - u_bp), 0.001) * sign(u_wp - u_bp);
      rgb = clamp((rgb * 255.0 - u_bp) / denom, 0.0, 1.0);
      float br = ((rgb.r + rgb.g + rgb.b) / 3.0) * tex.a;

      if (u_fade > 0.0) {
        br = mix(br, 1.0, 1.0 - smoothstep(0.0, u_fade, lc.y));
      }

      if (br > u_thresh / 255.0) {
        gl_FragColor = vec4(u_bg, u_bgOp);
        return;
      }

      float lw = (1.0 - br) * (u_maxW - u_minW) + u_minW;
      float cellLocalX = fract(lc.x * u_grid.x);
      if (abs(cellLocalX - 0.5) < lw * 0.5) {
        gl_FragColor = vec4(u_fill, u_fillOp);
      } else {
        gl_FragColor = vec4(u_bg, u_bgOp);
      }
    }
  `

  function compile(type, src) {
    const s = gl.createShader(type)
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return s
  }

  const prog = gl.createProgram()
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc))
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc))
  gl.linkProgram(prog)
  gl.useProgram(prog)

  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'a_pos')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

  const u = (name) => gl.getUniformLocation(prog, name)
  const bgRgb = hexToRgb(bg)
  const fillRgb = hexToRgb(fill)

  const stateLayers = layers.map((l) => {
    const cfg = Object.assign(
      {
        gamma: 1,
        blackPoint: 0,
        whitePoint: 255,
        threshold: 255,
        xSquares: 100,
        ySquares: 100,
        minSquareWidth: -0.02,
        maxSquareWidth: 1.02,
        x: '0%',
        y: '0%',
        width: '100%',
        height: '100%',
        bgOpacity: 1,
        fillOpacity: 1
      },
      l.config || {}
    )

    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)

    const avgCanvas = document.createElement('canvas')
    avgCanvas.width = cfg.xSquares * 3
    avgCanvas.height = cfg.ySquares * 3
    const avgCtx = avgCanvas.getContext('2d')

    const item = {
      def: l,
      cfg,
      tex,
      avgCanvas,
      avgCtx,
      ready: false,
      source: null
    }

    if (l.type === 'canvas') {
      item.source = l.el
      item.ready = true
      uploadAveraged(item)
    } else if (l.type === 'image') {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => {
        item.source = img
        item.ready = true
        uploadAveraged(item)
      }
      img.src = l.src
    }

    return item
  })

  function uploadAveraged(item) {
    const { avgCanvas, avgCtx, source, tex } = item
    if (!source) return
    avgCtx.fillStyle = '#000'
    avgCtx.fillRect(0, 0, avgCanvas.width, avgCanvas.height)
    avgCtx.imageSmoothingEnabled = true
    avgCtx.imageSmoothingQuality = 'high'
    avgCtx.drawImage(source, 0, 0, avgCanvas.width, avgCanvas.height)

    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, avgCanvas)
  }

  function parseDim(val, total, cssW) {
    if (typeof val === 'number') return val
    if (typeof val === 'string') {
      if (val.endsWith('%')) return (parseFloat(val) / 100) * total
      if (val.endsWith('vw')) return (parseFloat(val) / 100) * cssW
    }
    return parseFloat(val) || 0
  }

  let W = 1
  let H = 1
  let cssW = 1
  const ro = new ResizeObserver((entries) => {
    const rect = entries[0].contentRect
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    cssW = rect.width
    W = Math.max(1, Math.round(rect.width * dpr))
    H = Math.max(1, Math.round(rect.height * dpr))
    canvas.width = W
    canvas.height = H
    gl.viewport(0, 0, W, H)
  })
  ro.observe(canvas)

  let visible = false
  let rafId = null

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries[0].isIntersecting
      if (visible && !rafId) loop()
    },
    { rootMargin: '20% 0px 20% 0px' }
  )
  io.observe(canvas)

  function render() {
    gl.clearColor(0, 0, 0, 0)
    gl.clear(gl.COLOR_BUFFER_BIT)

    for (const it of stateLayers) {
      if (!it.ready) continue
      const c = it.cfg
      const x = parseDim(c.x, W, cssW * (W / Math.max(1, cssW)))
      const y = parseDim(c.y, H, cssW * (W / Math.max(1, cssW)))
      const w = parseDim(c.width, W, cssW * (W / Math.max(1, cssW)))
      const h = parseDim(c.height, H, cssW * (W / Math.max(1, cssW)))
      const by = H - y - h

      gl.bindTexture(gl.TEXTURE_2D, it.tex)
      gl.uniform2f(u('u_res'), W, H)
      gl.uniform4f(u('u_rect'), x, by, w, h)
      gl.uniform2f(u('u_grid'), c.xSquares, c.ySquares)
      gl.uniform2f(u('u_texSize'), it.avgCanvas.width, it.avgCanvas.height)
      gl.uniform1f(u('u_gamma'), c.gamma)
      gl.uniform1f(u('u_bp'), c.blackPoint)
      gl.uniform1f(u('u_wp'), c.whitePoint)
      gl.uniform1f(u('u_thresh'), c.threshold)
      gl.uniform1f(u('u_minW'), c.minSquareWidth)
      gl.uniform1f(u('u_maxW'), c.maxSquareWidth)
      gl.uniform1f(u('u_cut'), it.def.cut ?? 0.035)
      gl.uniform1f(u('u_fade'), it.def.fade ?? 0)
      gl.uniform1f(u('u_flipX'), it.def.flipX ? 1 : 0)
      gl.uniform1f(u('u_flipY'), it.def.flipY ? 1 : 0)
      gl.uniform3fv(u('u_bg'), bgRgb)
      gl.uniform3fv(u('u_fill'), fillRgb)
      gl.uniform1f(u('u_bgOp'), c.bgOpacity)
      gl.uniform1f(u('u_fillOp'), c.fillOpacity)

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }
  }

  function loop() {
    if (!visible) {
      rafId = null
      return
    }
    render()
    rafId = requestAnimationFrame(loop)
  }

  return { layers: stateLayers, render }
}
