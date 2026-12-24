/* ==========================================================================
   SciBook lib/circuit.js — 회로 이론 라이브러리 (전역 Ckt)
   값 읽기·쓰기(SI 접두사), 복소수, 선형 방정식 풀이, 회로 해석기(수정 마디 해석
   MNA: 직류·교류(페이저)·s 영역·과도·0⁻/0⁺ 초기값·테브난·전달 함수와 극·영점),
   다항식·부분 분수·역라플라스, 푸리에 급수·FFT, 2포트 파라미터, 3상 회로,
   보드 선도·페이저도·극–영점 그림, 회로도(작은 회로도 언어 → 해석기 + 캔버스·SVG
   그림, 전류 흐름 애니메이션, 끌어서 값 바꾸기).
   의존: engine/js/scibook.js (그리기 함수만). 해석 부분은 node에서도 돈다.

   관례
   - 단위는 SI: Ω, F, H, V, A, s, Hz. 각도 인자는 이름에 deg가 붙거나 ph면 도(°).
   - 소자 전류 i(이름)은 수동 부호 규약: 첫째 단자(a)로 들어가 소자를 지나 둘째 단자(b)로
     나오는 전류. 전원도 같다(배터리가 전력을 내면 p < 0).
     전류원 ['I', 이름, a, b, 값]은 소자 안에서 a → b로 값만큼 흘린다(화살표가 b를 향함).
   - 페이저는 코사인 기준 최댓값 페이저: v(t) = Vm cos(ωt + φ) ↔ Vm∠φ.
     교류 해석 결과의 p(이름)은 평균 전력 ½Re(V I*), S(이름)은 복소 전력 ½V I*.
     (실횻값 페이저로 쓰려면 전원 크기를 실횻값으로 주고 S를 2배로 읽는다. 3상 도우미는 실횻값.)
   - 다항식 계수는 내림차순: [1, 3, 2] = s² + 3s + 2.
   ========================================================================== */
(function (root) {
  "use strict";
  const Ckt = (root.Ckt = {});
  Ckt.version = "1.0";
  const PI = Math.PI, TAU = 2 * Math.PI, D2R = PI / 180;

  /* ======================================================================
     값 읽기·쓰기
     ====================================================================== */
  const PFX = { T: 1e12, G: 1e9, M: 1e6, k: 1e3, K: 1e3, m: 1e-3, u: 1e-6, "µ": 1e-6, "μ": 1e-6, n: 1e-9, p: 1e-12, f: 1e-15 };
  /** "4.7k" → 4700, "10µF" → 1e-5, "1M" → 1e6(메가), "5m" → 0.005(밀리). 단위 글자(Ω V A F H Hz S W s)는 무시. */
  Ckt.parseVal = function (s) {
    if (typeof s === "number") return s;
    if (s == null) return NaN;
    let t = String(s).trim().replace(/\s+/g, "").replace(/[−–]/g, "-");
    t = t.replace(/(ohms?|Ω|VAR|var|VA|Hz|V|A|F|H|S|W|s)$/, "");
    const m = /^([-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?)(meg|Meg|MEG|[TGMkKmuµμnpf])?$/.exec(t);
    if (!m) return NaN;
    const x = parseFloat(m[1]);
    if (!m[2]) return x;
    return /meg/i.test(m[2]) ? x * 1e6 : x * PFX[m[2]];
  };
  const SIP = [[1e12, "T"], [1e9, "G"], [1e6, "M"], [1e3, "k"], [1, ""], [1e-3, "m"], [1e-6, "µ"], [1e-9, "n"], [1e-12, "p"], [1e-15, "f"]];
  /** 공학 표기: Ckt.fmt(4700,'Ω') → "4.7 kΩ", Ckt.fmt(-0.0021,'A') → "−2.1 mA" */
  Ckt.fmt = function (x, unit = "", digits = 3) {
    if (x == null || typeof x !== "number" || !isFinite(x)) return "—";
    const sp = unit ? " " : "";
    if (x === 0) return "0" + sp + unit;
    const a = Math.abs(x);
    let i = SIP.findIndex(([v]) => a >= v * (1 - 1e-9));
    if (i < 0) i = SIP.length - 1;
    let r = Number((x / SIP[i][0]).toPrecision(digits));
    if (Math.abs(r) >= 1000 && i > 0) { i--; r = Number((x / SIP[i][0]).toPrecision(digits)); }
    return (r < 0 ? "−" : "") + String(Math.abs(r)) + sp + SIP[i][1] + unit;
  };
  /** TeX용 수: 정수면 정수, 아니면 유효 d자리(지수는 \times10^{n}) */
  Ckt.num = function (x, d = 4) {
    if (!isFinite(x)) return String(x);
    const r = Math.round(x);
    if (Math.abs(x - r) < 1e-9 * Math.max(1, Math.abs(x))) return String(r === 0 ? 0 : r);
    let s = String(Number(x.toPrecision(d)));
    if (/e/.test(s)) { const [m, e] = s.split("e"); s = `${m}\\times10^{${parseInt(e, 10)}}`; }
    return s;
  };
  /** 표준 저항값 계열: Ckt.E(12) → [1,1.2,1.5,…], Ckt.nearestE(4900, 24) → 5100 */
  const ESER = {
    6: [1.0, 1.5, 2.2, 3.3, 4.7, 6.8],
    12: [1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2],
    24: [1.0, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2.0, 2.2, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.3, 4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1],
  };
  // E48·E96(정밀 저항): 10^(i/n)을 유효 숫자 3자리로 (표준표와 같다)
  for (const n of [48, 96]) ESER[n] = Array.from({ length: n }, (_, i) => Number(Math.pow(10, i / n).toFixed(2)));
  Ckt.E = (n = 12) => (ESER[n] || ESER[12]).slice();
  Ckt.nearestE = function (x, n = 12) {
    if (!(x > 0)) return NaN;
    const e = Math.floor(Math.log10(x)), s = ESER[n] || ESER[12];
    let best = NaN, bd = Infinity;
    for (const k of [e - 1, e, e + 1]) for (const m of s) { const v = Number((m * Math.pow(10, k)).toPrecision(3)); const d = Math.abs(Math.log(v / x)); if (d < bd) { bd = d; best = v; } }
    return best;
  };
  /** 병렬 결합: Ckt.par(6, 3) → 2 (복소수도 가능) */
  Ckt.par = function (...zs) {
    if (zs.some((z) => typeof z === "object")) return C.inv(zs.reduce((s, z) => C.add(s, C.inv(z)), C.of(0)));
    return 1 / zs.reduce((s, z) => s + 1 / z, 0);
  };

  /* ======================================================================
     복소수 {re, im}
     ====================================================================== */
  const C = (Ckt.cx = {
    of: (re, im = 0) => ({ re, im }),
    from: (z) => (typeof z === "number" ? { re: z, im: 0 } : z),
    polar: (m, deg = 0) => ({ re: m * Math.cos(deg * D2R), im: m * Math.sin(deg * D2R) }),
    add: (a, b) => ((a = C.from(a)), (b = C.from(b)), { re: a.re + b.re, im: a.im + b.im }),
    sub: (a, b) => ((a = C.from(a)), (b = C.from(b)), { re: a.re - b.re, im: a.im - b.im }),
    mul: (a, b) => ((a = C.from(a)), (b = C.from(b)), { re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re }),
    div: (a, b) => { a = C.from(a); b = C.from(b); const d = b.re * b.re + b.im * b.im; return { re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d }; },
    scale: (a, k) => ((a = C.from(a)), { re: a.re * k, im: a.im * k }),
    neg: (a) => ((a = C.from(a)), { re: -a.re, im: -a.im }),
    conj: (a) => ((a = C.from(a)), { re: a.re, im: -a.im }),
    abs: (a) => ((a = C.from(a)), Math.hypot(a.re, a.im)),
    arg: (a) => ((a = C.from(a)), Math.atan2(a.im, a.re)),
    deg: (a) => ((a = C.from(a)), Math.atan2(a.im, a.re) / D2R),
    inv: (a) => C.div(1, a),
    exp: (a) => { a = C.from(a); const m = Math.exp(a.re); return { re: m * Math.cos(a.im), im: m * Math.sin(a.im) }; },
    sqrt: (a) => { a = C.from(a); const r = Math.hypot(a.re, a.im); return { re: Math.sqrt(Math.max(0, (r + a.re) / 2)), im: (a.im < 0 ? -1 : 1) * Math.sqrt(Math.max(0, (r - a.re) / 2)) }; },
    /** 직각형 문자열 "3 + j4" */
    str: (z, d = 3) => { z = C.from(z); const f = (x) => String(Number(x.toPrecision(d))); return z.im >= 0 ? `${f(z.re)} + j${f(z.im)}` : `${f(z.re)} − j${f(-z.im)}`; },
    /** 극형식 문자열 "10 V ∠ 30.0°" */
    pstr: (z, unit = "", d = 3, dd = 1) => `${Ckt.fmt(C.abs(z), unit, d)} ∠ ${C.deg(z).toFixed(dd).replace("-", "−")}°`,
    /** TeX 극형식: 10\angle 30^\circ */
    tex: (z, d = 3) => `${Ckt.num(C.abs(z), d)}\\angle ${Ckt.num(C.deg(z), d)}^\\circ`,
  });
  /** "3+4j", "3-j4", "j5", "10@30", "10∠30°" → {re, im} */
  Ckt.parseCx = function (s) {
    if (s == null) return C.of(NaN, NaN);
    if (typeof s === "number") return C.of(s, 0);
    if (typeof s === "object") return C.from(s);
    const t = String(s).replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/(Ω|ohms?)$/, "");
    const m = /^([^@∠]+)[@∠]([-+]?\d*\.?\d+(?:[eE][-+]?\d+)?)°?$/.exec(t);
    if (m) return C.polar(Ckt.parseVal(m[1]), parseFloat(m[2]));
    let re = 0, im = 0;
    for (const term of t.split(/(?<![eE])(?=[+-])/)) {
      if (!term) continue;
      if (/j/i.test(term)) {
        const c = term.replace(/j/i, "");
        im += c === "" || c === "+" ? 1 : c === "-" ? -1 : Ckt.parseVal(c);
      } else re += Ckt.parseVal(term);
    }
    return C.of(re, im);
  };

  /* ======================================================================
     선형 방정식 (가우스 소거, 부분 피벗, 실수·복소)
     ====================================================================== */
  function gauss(n, Ar, Ai, br, bi) {
    const cp = !!Ai;
    let logdet = 0, argdet = 0;
    for (let k = 0; k < n; k++) {
      let p = -1, mx = 0;
      for (let i = k; i < n; i++) { const v = cp ? Math.hypot(Ar[i * n + k], Ai[i * n + k]) : Math.abs(Ar[i * n + k]); if (v > mx) { mx = v; p = i; } }
      if (p < 0 || !(mx > 0) || !isFinite(mx)) return null;
      if (p !== k) {
        for (let j = k; j < n; j++) {
          let t = Ar[k * n + j]; Ar[k * n + j] = Ar[p * n + j]; Ar[p * n + j] = t;
          if (cp) { t = Ai[k * n + j]; Ai[k * n + j] = Ai[p * n + j]; Ai[p * n + j] = t; }
        }
        let t = br[k]; br[k] = br[p]; br[p] = t;
        if (cp) { t = bi[k]; bi[k] = bi[p]; bi[p] = t; }
        argdet += PI;
      }
      const pr = Ar[k * n + k], pi = cp ? Ai[k * n + k] : 0, d = pr * pr + pi * pi;
      logdet += 0.5 * Math.log(d); argdet += Math.atan2(pi, pr);
      for (let i = k + 1; i < n; i++) {
        const ar = Ar[i * n + k], ai = cp ? Ai[i * n + k] : 0;
        if (ar === 0 && ai === 0) continue;
        const fr = cp ? (ar * pr + ai * pi) / d : ar / pr, fi = cp ? (ai * pr - ar * pi) / d : 0;
        for (let j = k; j < n; j++) {
          const kr = Ar[k * n + j], ki = cp ? Ai[k * n + j] : 0;
          if (kr === 0 && ki === 0) continue;
          Ar[i * n + j] -= fr * kr - fi * ki;
          if (cp) Ai[i * n + j] -= fr * ki + fi * kr;
        }
        const r0 = br[k], i0 = cp ? bi[k] : 0;
        br[i] -= fr * r0 - fi * i0;
        if (cp) bi[i] -= fr * i0 + fi * r0;
      }
    }
    const xr = new Float64Array(n), xi = cp ? new Float64Array(n) : null;
    for (let i = n - 1; i >= 0; i--) {
      let sr = br[i], si = cp ? bi[i] : 0;
      for (let j = i + 1; j < n; j++) {
        const ar = Ar[i * n + j], ai = cp ? Ai[i * n + j] : 0;
        sr -= ar * xr[j] - (cp ? ai * xi[j] : 0);
        if (cp) si -= ar * xi[j] + ai * xr[j];
      }
      const pr = Ar[i * n + i], pi = cp ? Ai[i * n + i] : 0, d = pr * pr + pi * pi;
      xr[i] = cp ? (sr * pr + si * pi) / d : sr / pr;
      if (cp) xi[i] = (si * pr - sr * pi) / d;
      if (!isFinite(xr[i]) || (cp && !isFinite(xi[i]))) return null;
    }
    return { xr, xi, logdet, argdet };
  }
  /** 실수 연립방정식: Ckt.solve([[3,-1],[-1,2]], [2,1]) → [1, 1] (특이하면 null) */
  Ckt.solve = function (A, b) {
    const n = b.length, M = new Float64Array(n * n), z = Float64Array.from(b);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) M[i * n + j] = A[i][j];
    const r = gauss(n, M, null, z, null);
    return r ? Array.from(r.xr) : null;
  };
  /** 복소 연립방정식: 원소는 수 또는 {re,im} */
  Ckt.csolve = function (A, b) {
    const n = b.length, Mr = new Float64Array(n * n), Mi = new Float64Array(n * n), zr = new Float64Array(n), zi = new Float64Array(n);
    for (let i = 0; i < n; i++) { const bb = C.from(b[i]); zr[i] = bb.re; zi[i] = bb.im; for (let j = 0; j < n; j++) { const a = C.from(A[i][j]); Mr[i * n + j] = a.re; Mi[i * n + j] = a.im; } }
    const r = gauss(n, Mr, Mi, zr, zi);
    return r ? Array.from(r.xr, (x, i) => C.of(x, r.xi[i])) : null;
  };
  /** 실수 행렬식 */
  Ckt.det = function (A) {
    const n = A.length, M = new Float64Array(n * n), z = new Float64Array(n);
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) M[i * n + j] = A[i][j];
    const r = gauss(n, M, null, z, null);
    return r ? Math.exp(r.logdet) * Math.cos(r.argdet) : 0;
  };

  /* ======================================================================
     전원 파형
     ====================================================================== */
  function normSrc(v) {
    if (v == null) v = 0;
    if (typeof v === "string") v = Ckt.parseVal(v);
    if (typeof v === "number") return { dc: v, ac: 0, ph: 0, freq: null, tv: () => v, bps: () => [], kind: "dc", raw: v };
    const P = (a) => a.map((x) => Ckt.parseVal(x));
    const s = { ac: 0, ph: 0, freq: v.f != null ? Ckt.parseVal(v.f) : null, raw: v };
    let tv = null, bps = () => [], kind = "dc", dcDef = null;
    if (typeof v.fn === "function") { tv = v.fn; kind = "fn"; }
    else if (v.step) {
      const [v0, v1, t0 = 0, tr = 0] = P(v.step);
      tv = (t) => (t < t0 ? v0 : tr > 0 && t < t0 + tr ? v0 + ((v1 - v0) * (t - t0)) / tr : v1);
      bps = () => (tr > 0 ? [t0, t0 + tr] : [t0]); kind = "step";
    } else if (v.pulse) {
      const [p1, p2, td = 0, tr = 0, tf = 0, pw = Infinity, per = Infinity] = P(v.pulse);
      tv = (t) => {
        if (t < td) return p1;
        let x = t - td;
        if (isFinite(per) && per > 0) x %= per;
        if (x < tr) return p1 + ((p2 - p1) * x) / tr;
        x -= tr; if (x < pw) return p2;
        x -= pw; if (x < tf) return p2 + ((p1 - p2) * x) / tf;
        return p1;
      };
      bps = (tstop) => {
        const out = [];
        for (let k = 0; k < 20000; k++) {
          const b = td + k * (isFinite(per) ? per : 0);
          if (b > tstop) break;
          out.push(b, b + tr, b + tr + pw, b + tr + pw + tf);
          if (!isFinite(per)) break;
        }
        return out.filter((x) => isFinite(x));
      };
      kind = "pulse";
    } else if (v.sin || v.cos) {
      const isSin = !!v.sin, [off = 0, amp = 0, f = 0, phd = 0, td = 0] = P(v.sin || v.cos), w = TAU * f;
      tv = (t) => off + amp * (isSin ? Math.sin : Math.cos)(w * Math.max(t - td, 0) + phd * D2R);
      s.ac = amp; s.ph = isSin ? phd - 90 : phd;
      if (s.freq == null) s.freq = f;
      dcDef = off; kind = isSin ? "sin" : "cos";
      bps = () => (td > 0 ? [td] : []);
    } else if (v.pwl) {
      const pts = v.pwl.map(P);
      tv = (t) => {
        if (t <= pts[0][0]) return pts[0][1];
        for (let i = 1; i < pts.length; i++) if (t <= pts[i][0]) { const [t0, y0] = pts[i - 1], [t1, y1] = pts[i]; return t1 > t0 ? y0 + ((y1 - y0) * (t - t0)) / (t1 - t0) : y1; }
        return pts[pts.length - 1][1];
      };
      bps = () => pts.map((p) => p[0]); kind = "pwl";
    }
    if (v.ac != null) s.ac = Ckt.parseVal(v.ac);
    if (v.ph != null) s.ph = +v.ph;
    const dcv = v.dc != null ? Ckt.parseVal(v.dc) : null;
    if (!tv && s.ac && s.freq) { const w = TAU * s.freq, a = s.ac, ph = s.ph * D2R, o = dcv || 0; tv = (t) => o + a * Math.cos(w * t + ph); kind = "cos"; dcDef = o; }
    if (!tv) tv = () => dcv ?? 0;
    s.tv = tv; s.bps = bps; s.kind = kind;
    s.dc = dcv != null ? dcv : dcDef != null ? dcDef : tv(-1e-300);
    return s;
  }
  Ckt.source = normSrc;

  /* ======================================================================
     회로(넷리스트)와 수정 마디 해석
     ====================================================================== */
  const GND = new Set(["0", "gnd", "GND", "ground"]);
  const canon = (n) => { n = String(n); return GND.has(n) ? "0" : n; };
  const T0M = -1e-300;

  function Circuit(list) {
    this.els = []; this.by = {}; this.gmin = 1e-12;
    (list || []).forEach((e) => this.add(e));
  }
  Ckt.Circuit = Circuit;
  /**
   * 넷리스트로 회로 만들기. 소자 형식(배열):
   *  ['R'|'C'|'L', 이름, a, b, 값, {ic}]          C의 ic = 초기 전압, L의 ic = 초기 전류
   *  ['Z', 이름, a, b, '3+4j']                     고정 복소 임피던스(교류 해석용)
   *  ['V', 이름, +, −, 전원], ['I', 이름, a, b, 전원]   전원 = 수 | {dc, ac, ph, f, sin|cos:[off,amp,f,ph], step:[v0,v1,t0,tr], pulse:[v1,v2,td,tr,tf,pw,per], pwl:[[t,v]…], fn}
  *  ['W', 이름, a, b]                              0 V 전원(전류계)
   *  ['E', 이름, +, −, c+, c−, 이득]  VCVS   ['G', 이름, a, b, c+, c−, gm]  VCCS(a→b)
   *  ['F', 이름, a, b, 제어소자, β]  CCCS     ['H', 이름, +, −, 제어소자, r]  CCVS
   *  ['OA', 이름, +입력, −입력, 출력, {A, Ro, Rin, vsat}]   옵션 없으면 이상 연산 증폭기
   *  ['T', 이름, p1, n1, p2, n2, n]   이상 변압기 n = N2/N1 (점은 p1, p2), V2 = nV1
   *  ['K', 이름, L1, L2, k]           결합 계수(음수면 점이 반대쪽)
   *  ['S', 이름, a, b, {on, at, ron, roff}]   스위치: on = t<0 상태, at = 바뀌는 시각(수 또는 배열)
   *  ['D', 이름, 애노드, 캐소드, {Is, n}]      ['M', 이름, d, g, s, {type:'n'|'p', k, vt, lambda}]
   */
  Ckt.circuit = (list) => new Circuit(list);

  Circuit.prototype.add = function (e) {
    let el;
    if (Array.isArray(e)) {
      const type = String(e[0]).toUpperCase(), name = String(e[1]), r = e.slice(2);
      const o = (x) => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
      switch (type) {
        case "R": case "C": case "L": case "Z": el = { type, name, nodes: [r[0], r[1]], value: r[2], opts: o(r[3]) }; break;
        case "V": case "I": el = { type, name, nodes: [r[0], r[1]], src: r[2], opts: o(r[3]) }; break;
        case "W": case "S": case "D": el = { type, name, nodes: [r[0], r[1]], opts: o(r[2]) }; break;
        case "E": case "G": el = { type, name, nodes: [r[0], r[1]], ctrlNodes: [r[2], r[3]], value: r[4], opts: {} }; break;
        case "F": case "H": el = { type, name, nodes: [r[0], r[1]], ctrl: String(r[2]), value: r[3], opts: {} }; break;
        case "OA": el = { type, name, nodes: [r[0], r[1], r[2]], opts: o(r[3]) }; break;
        case "T": el = { type, name, nodes: [r[0], r[1], r[2], r[3]], value: r[4], opts: {} }; break;
        case "K": el = { type, name, nodes: [], ctrl: [String(r[0]), String(r[1])], value: r[2], opts: {} }; break;
        case "M": el = { type, name, nodes: [r[0], r[1], r[2]], opts: o(r[3]) }; break;
        default: throw new Error("Ckt: 모르는 소자 " + type);
      }
    } else el = Object.assign({ opts: {} }, e, { type: String(e.type).toUpperCase() });
    el.nodes = (el.nodes || []).map(canon);
    if (el.ctrlNodes) el.ctrlNodes = el.ctrlNodes.map(canon);
    this._norm(el);
    if (this.by[el.name]) throw new Error("Ckt: 이름이 겹칩니다 " + el.name);
    this.els.push(el); this.by[el.name] = el;
    return this;
  };
  Circuit.prototype._norm = function (el) {
    if (el.type === "Z") el.value = Ckt.parseCx(el.value);
    else if (el.value != null && typeof el.value !== "object") el.value = Ckt.parseVal(el.value);
    if (el.type === "V" || el.type === "I") el.s = normSrc(el.src);
    if (el.type === "S") {
      const O = el.opts;
      el.on = !!O.on; el.at = [].concat(O.at ?? []).map(Ckt.parseVal).sort((a, b) => a - b);
      el.ron = O.ron != null ? Ckt.parseVal(O.ron) : 1e-6; el.roff = O.roff != null ? Ckt.parseVal(O.roff) : 1e12;
    }
  };
  /** 마디 이름 정리(접지 별명 → "0", 회로도에서 같은 마디에 붙은 다른 N 이름 → 첫 이름) */
  Circuit.prototype.node = function (n) { n = canon(n); return (this.alias && this.alias[n]) || n; };
  Circuit.prototype._push = function (el) { this.els.push(el); this.by[el.name] = el; return this; };
  Circuit.prototype.clone = function () {
    const c = new Circuit(); c.gmin = this.gmin;
    for (const e of this.els) {
      const n = Object.assign({}, e, { nodes: e.nodes.slice(), opts: Object.assign({}, e.opts) });
      if (e.ctrlNodes) n.ctrlNodes = e.ctrlNodes.slice();
      if (Array.isArray(e.ctrl)) n.ctrl = e.ctrl.slice();
      if (e.at) n.at = e.at.slice();
      c._push(n);
    }
    return c;
  };
  /** 독립 전원을 모두 끈다(V → 단락, I → 개방). keep: 남길 전원 이름 배열 */
  Circuit.prototype.zeroSources = function (keep) {
    const K = new Set(keep || []);
    for (const e of this.els) if ((e.type === "V" || e.type === "I") && !K.has(e.name)) { e.src = 0; e.s = normSrc(0); }
    return this;
  };
  /** 값 바꾸기: R·C·L은 수나 "4.7k", 전원은 전원 사양, 스위치는 true/false 또는 {on, at}, OA·D·M은 옵션 객체 */
  Circuit.prototype.set = function (name, v) {
    const e = this.by[name];
    if (!e) throw new Error("Ckt: 소자 없음 " + name);
    if (e.type === "V" || e.type === "I") { e.src = v; e.s = normSrc(v); }
    else if (e.type === "S") { if (typeof v === "boolean") e.on = v; else { Object.assign(e.opts, v); this._norm(e); } }
    else if (e.type === "Z") e.value = Ckt.parseCx(v);
    else if (e.type === "OA" || e.type === "D" || e.type === "M") Object.assign(e.opts, v);
    else e.value = Ckt.parseVal(v);
    return this;
  };
  Circuit.prototype.get = function (name) {
    const e = this.by[name];
    if (!e) return undefined;
    if (e.type === "V" || e.type === "I") return e.src;
    if (e.type === "S") return e.on;
    if (e.type === "OA" || e.type === "D" || e.type === "M") return e.opts;
    return e.value;
  };
  Circuit.prototype.nodeNames = function () { return [...this._index("dc").nodes.keys()]; };
  Circuit.prototype._hasNL = function () {
    return this.els.some((e) => e.type === "D" || e.type === "M" || (e.type === "OA" && e.opts.vsat != null));
  };
  // 0⁺ 풀이: C는 전압원 + 아주 작은 직렬 저항 h/C, L은 전류원 + 아주 작은 병렬 컨덕턴스 h/L(후방 오일러 한 걸음, h = 1 fs).
  // 병렬 커패시터·직렬 인덕터도 특이 행렬이 되지 않고, 초기값이 어긋나면 전하가 C 비율로 나뉜다.
  const HINIT = 1e-15;
  const oaFinite = (e) => e.opts.A != null || e.opts.vsat != null;
  const oaInternal = (e) => oaFinite(e) && e.opts.Ro > 0;
  function needBr(e, mode) {
    switch (e.type) {
      case "V": case "W": case "E": case "H": case "OA": case "T": return true;
      case "L": return mode !== "init";
      case "C": return mode === "init";
      case "R": return Math.abs(e.value) < 1e-12;
      default: return false;
    }
  }
  Circuit.prototype._index = function (mode) {
    const nodes = new Map();
    const add = (n) => { if (n !== "0" && !nodes.has(n)) nodes.set(n, nodes.size); };
    for (const e of this.els) {
      e.nodes.forEach(add);
      if (e.ctrlNodes) e.ctrlNodes.forEach(add);
      if (e.type === "OA" && oaInternal(e)) add(e.name + "#o");
    }
    let n = nodes.size;
    const br = {};
    for (const e of this.els) if (needBr(e, mode)) br[e.name] = n++;
    for (const e of this.els) if (e.type === "L") e._mut = [];
    for (const e of this.els) if (e.type === "K") {
      const [a, b] = e.ctrl.map((x) => this.by[x]);
      if (!a || !b || a.type !== "L" || b.type !== "L") throw new Error("Ckt: K는 인덕터 두 개를 잇습니다 " + e.name);
      const M = e.value * Math.sqrt(a.value * b.value);
      a._mut.push([b.name, M]); b._mut.push([a.name, M]);
    }
    return { nodes, br, n, mode };
  };
  const swOn = (e, t) => { let on = e.on; if (t != null) for (const ta of e.at) if (t >= ta) on = !on; return on; };
  Circuit.prototype._srcVal = function (e, A) {
    const s = e.s;
    if (A.unit != null) return e.name === A.unit ? [1, 0] : [0, 0];
    if (A.only && !A.only.has(e.name)) return [0, 0];
    if (A.mode === "s") {
      if (A.f != null && s.freq != null && Math.abs(s.freq - A.f) > 1e-9 * Math.max(1, Math.abs(A.f))) return [0, 0];
      return [s.ac * Math.cos(s.ph * D2R), s.ac * Math.sin(s.ph * D2R)];
    }
    if (A.mode === "dc") return [(A.t != null ? s.tv(A.t) : s.dc) * (A.scale ?? 1), 0];
    return [s.tv(A.t), 0];
  };
  function pnjlim(vnew, vold, vt, vcrit) {
    if (vnew > vcrit && Math.abs(vnew - vold) > 2 * vt) {
      if (vold > 0) { const arg = 1 + (vnew - vold) / vt; vnew = arg > 0 ? vold + vt * Math.log(arg) : vcrit; }
      else vnew = vt * Math.log(Math.max(vnew / vt, 1e-30));
    }
    return vnew;
  }
  function diodeEval(O, vd) {
    const Is = O.Is ?? 1e-14, nVt = (O.n ?? 1) * (O.Vt ?? 0.025852), x = vd / nVt;
    if (x > 80) { const e80 = Math.exp(80); return [Is * (e80 * (1 + x - 80) - 1), (Is * e80) / nVt]; }
    const ex = Math.exp(x);
    return [Is * (ex - 1), (Is * ex) / nVt];
  }
  Ckt.diode = (vd, O = {}) => diodeEval(O, vd)[0];
  function mosI(O, vg, vd, vs) {
    const p = O.type === "p" ? -1 : 1, k = O.k ?? 1e-3, vt = Math.abs(O.vt ?? 0.5), lam = O.lambda ?? 0;
    let vgs = p * (vg - vs), vds = p * (vd - vs), sg = 1;
    if (vds < 0) { vgs = p * (vg - vd); vds = -vds; sg = -1; }
    const vov = vgs - vt;
    let id = 0;
    if (vov > 0) id = vds < vov ? k * (vov * vds - (vds * vds) / 2) * (1 + lam * vds) : 0.5 * k * vov * vov * (1 + lam * vds);
    return p * sg * id;
  }
  Ckt.mosfet = (vgs, vds, O = {}) => mosI(O, vgs, vds, 0);
  function satF(O, u) {
    const Ag = O.A ?? 1e5, vs = O.vsat, lo = Array.isArray(vs) ? vs[0] : -vs, hi = Array.isArray(vs) ? vs[1] : vs;
    const Vm = (hi + lo) / 2, Vh = (hi - lo) / 2, z = (Ag * u - Vm) / Vh, th = Math.tanh(Math.max(-40, Math.min(40, z)));
    return [Vm + Vh * th, Ag * (1 - th * th)];
  }

  /** 소자 전류(a→b)를 미지수의 1차식으로: {terms:[[k, re, im]], c:[re, im]} */
  Circuit.prototype._iexpr = function (name, ix, A, depth = 0) {
    const e = this.by[name];
    if (!e) throw new Error("Ckt: 제어 소자 없음 " + name);
    const N = (nm) => (nm === "0" ? -1 : ix.nodes.get(nm));
    const T = [], c = [0, 0];
    const vt = (a, b, gr, gi = 0) => { const ia = N(a), ib = N(b); if (ia >= 0) T.push([ia, gr, gi]); if (ib >= 0) T.push([ib, -gr, -gi]); };
    if (ix.br[name] != null) { T.push([ix.br[name], 1, 0]); return { terms: T, c }; }
    const [a, b] = e.nodes;
    switch (e.type) {
      case "R": vt(a, b, 1 / e.value); break;
      case "S": vt(a, b, 1 / (swOn(e, A.t) ? e.ron : e.roff)); break;
      case "Z": { if (A.mode === "s") { const Y = C.inv(e.value); vt(a, b, Y.re, Y.im); } else if (e.value.re > 0) vt(a, b, 1 / e.value.re); break; }
      case "C": {
        if (A.mode === "s") vt(a, b, A.s.re * e.value, A.s.im * e.value);
        else if (A.mode === "tran") { const [g, ieq] = this._capComp(e, A); vt(a, b, g); c[0] += ieq; }
        break;
      }
      case "L": c[0] = A.st.il[name]; break;
      case "I": { const v = this._srcVal(e, A); c[0] = v[0]; c[1] = v[1]; break; }
      case "G": { const [p, q] = e.ctrlNodes; vt(p, q, e.value); break; }
      case "F": {
        if (depth > 20) throw new Error("Ckt: 제어 소자 순환 " + name);
        const X = this._iexpr(e.ctrl, ix, A, depth + 1);
        for (const [k, re, im] of X.terms) T.push([k, e.value * re, e.value * im]);
        c[0] = e.value * X.c[0]; c[1] = e.value * X.c[1];
        break;
      }
      default: throw new Error("Ckt: 이 소자의 전류는 제어 변수로 쓸 수 없습니다 " + name);
    }
    return { terms: T, c };
  };
  Circuit.prototype._capComp = function (e, A) {
    const vp = A.st.vc[e.name];
    if (A.meth === "trap") { const g = (2 * e.value) / A.h; return [g, -(g * vp + A.st.ic[e.name])]; }
    const g = e.value / A.h; return [g, -g * vp];
  };

  Circuit.prototype._stamp = function (ix, A) {
    const n = ix.n, cp = A.mode === "s";
    const Ar = new Float64Array(n * n), Ai = cp ? new Float64Array(n * n) : null, zr = new Float64Array(n), zi = cp ? new Float64Array(n) : null;
    const N = (nm) => (nm === "0" ? -1 : ix.nodes.get(nm));
    const add = (i, j, re, im = 0) => { if (i < 0 || j < 0) return; Ar[i * n + j] += re; if (cp && im) Ai[i * n + j] += im; };
    const rhs = (i, re, im = 0) => { if (i < 0) return; zr[i] += re; if (cp && im) zi[i] += im; };
    const g2 = (a, b, gr, gi = 0) => { add(a, a, gr, gi); add(b, b, gr, gi); add(a, b, -gr, -gi); add(b, a, -gr, -gi); };
    const isrc = (a, b, re, im = 0) => { rhs(a, -re, -im); rhs(b, re, im); };
    const vrow = (k, a, b) => { add(a, k, 1); add(b, k, -1); add(k, a, 1); add(k, b, -1); };
    const X = A.x, V = (i) => (i < 0 || !X ? 0 : X[i]);
    if (!cp || (A.s.re === 0 && A.s.im === 0)) for (let i = 0; i < ix.nodes.size; i++) add(i, i, this.gmin);
    A.limActive = false;
    for (const e of this.els) {
      const a = N(e.nodes[0]), b = N(e.nodes[1]), k = ix.br[e.name];
      switch (e.type) {
        case "R": if (k != null) vrow(k, a, b); else g2(a, b, 1 / e.value); break;
        case "S": g2(a, b, 1 / (swOn(e, A.t) ? e.ron : e.roff)); break;
        case "Z": { if (cp) { const Y = C.inv(e.value); g2(a, b, Y.re, Y.im); } else if (e.value.re > 0) g2(a, b, 1 / e.value.re); break; }
        case "C": {
          if (cp) g2(a, b, A.s.re * e.value, A.s.im * e.value);
          else if (A.mode === "tran") { const [g, ieq] = this._capComp(e, A); g2(a, b, g); isrc(a, b, ieq); }
          else if (A.mode === "init") { vrow(k, a, b); add(k, k, -HINIT / e.value); rhs(k, A.st.vc[e.name]); }
          break;
        }
        case "L": {
          if (A.mode === "init") { isrc(a, b, A.st.il[e.name]); g2(a, b, HINIT / e.value); break; }
          vrow(k, a, b);
          if (cp) {
            add(k, k, -A.s.re * e.value, -A.s.im * e.value);
            for (const [j, M] of e._mut) add(k, ix.br[j], -A.s.re * M, -A.s.im * M);
          } else if (A.mode === "tran") {
            const f = A.meth === "trap" ? 2 / A.h : 1 / A.h;
            add(k, k, -f * e.value);
            let r = -f * e.value * A.st.il[e.name];
            for (const [j, M] of e._mut) { add(k, ix.br[j], -f * M); r -= f * M * A.st.il[j]; }
            if (A.meth === "trap") r -= A.st.vl[e.name];
            rhs(k, r);
          }
          break;
        }
        case "V": case "W": { vrow(k, a, b); if (e.type === "V") { const [vr, vi] = this._srcVal(e, A); rhs(k, vr, vi); } break; }
        case "I": { const [vr, vi] = this._srcVal(e, A); isrc(a, b, vr, vi); break; }
        case "E": { vrow(k, a, b); const c = N(e.ctrlNodes[0]), d = N(e.ctrlNodes[1]); add(k, c, -e.value); add(k, d, e.value); break; }
        case "G": { const c = N(e.ctrlNodes[0]), d = N(e.ctrlNodes[1]); add(a, c, e.value); add(a, d, -e.value); add(b, c, -e.value); add(b, d, e.value); break; }
        case "F": {
          const Xp = this._iexpr(e.ctrl, ix, A);
          for (const [j, re, im] of Xp.terms) { add(a, j, e.value * re, e.value * im); add(b, j, -e.value * re, -e.value * im); }
          isrc(a, b, e.value * Xp.c[0], e.value * Xp.c[1]);
          break;
        }
        case "H": {
          vrow(k, a, b);
          const Xp = this._iexpr(e.ctrl, ix, A);
          for (const [j, re, im] of Xp.terms) add(k, j, -e.value * re, -e.value * im);
          rhs(k, e.value * Xp.c[0], e.value * Xp.c[1]);
          break;
        }
        case "OA": {
          const p = a, m = b, o = N(e.nodes[2]), O = e.opts;
          if (!oaFinite(e)) { add(o, k, -1); add(k, p, 1); add(k, m, -1); break; }
          const oi = oaInternal(e) ? N(e.name + "#o") : o;
          add(oi, k, -1); add(k, oi, 1);
          if (O.Ro > 0) g2(oi, o, 1 / O.Ro);
          if (O.Rin > 0) g2(p, m, 1 / O.Rin);
          if (O.vsat == null) { const Ag = O.A; add(k, p, -Ag); add(k, m, Ag); }
          else if (!A.oaInv) {
            const u0 = V(p) - V(m), [F, Fp] = satF(O, u0);
            add(k, p, -Fp); add(k, m, Fp);
            if (!cp) rhs(k, F - Fp * u0);
          } else {
            // 역함수 꼴 A·u = Vm + Vh·atanh((vo−Vm)/Vh)를 vo 둘레에서 1차화한다(_newton의 두 번째 시도).
            // 반복 변수가 vo라서 음되먹임 회로가 포화에서 빠져나올 때 레일 사이를 오가며 튀지 않는다.
            const Ag = O.A ?? 1e5, vs = O.vsat, lo = Array.isArray(vs) ? vs[0] : -vs, hi = Array.isArray(vs) ? vs[1] : vs;
            const Vm = (hi + lo) / 2, Vh = (hi - lo) / 2, zc = 1 - 1e-9;
            const z0 = Math.max(-zc, Math.min(zc, (V(oi) - Vm) / Vh)), d = 1 - z0 * z0;
            add(k, p, -d * Ag); add(k, m, d * Ag);
            if (!cp) rhs(k, Vm + Vh * z0 - d * (Vm + Vh * Math.atanh(z0)));
          }
          break;
        }
        case "T": {
          const nn = e.value, p1 = a, n1 = b, p2 = N(e.nodes[2]), n2 = N(e.nodes[3]);
          add(p1, k, 1); add(n1, k, -1); add(p2, k, -1 / nn); add(n2, k, 1 / nn);
          add(k, p2, 1); add(k, n2, -1); add(k, p1, -nn); add(k, n1, nn);
          break;
        }
        case "D": {
          const O = e.opts, nVt = (O.n ?? 1) * (O.Vt ?? 0.025852), Is = O.Is ?? 1e-14;
          let vd = V(a) - V(b);
          if (!cp) {
            const vcrit = nVt * Math.log(nVt / (Math.SQRT2 * Is)), old = A.lim[e.name] ?? 0;
            const vl = pnjlim(vd, old, nVt, vcrit);
            if (Math.abs(vl - vd) > 1e-12) A.limActive = true;
            vd = vl; A.lim[e.name] = vd;
          }
          const [id, gd] = diodeEval(O, vd);
          g2(a, b, gd + this.gmin);
          if (!cp) isrc(a, b, id - gd * vd);
          break;
        }
        case "M": {
          const d = a, gt = b, s = N(e.nodes[2]), O = e.opts, vg = V(gt), vd = V(d), vs = V(s), h = 1e-6;
          const I0 = mosI(O, vg, vd, vs);
          const gm = (mosI(O, vg + h, vd, vs) - mosI(O, vg - h, vd, vs)) / (2 * h);
          const gdd = (mosI(O, vg, vd + h, vs) - mosI(O, vg, vd - h, vs)) / (2 * h);
          const gss = (mosI(O, vg, vd, vs + h) - mosI(O, vg, vd, vs - h)) / (2 * h);
          add(d, gt, gm); add(d, d, gdd); add(d, s, gss);
          add(s, gt, -gm); add(s, d, -gdd); add(s, s, -gss);
          g2(d, s, this.gmin);
          if (!cp) isrc(d, s, I0 - gm * vg - gdd * vd - gss * vs);
          break;
        }
        default: break;
      }
    }
    return { Ar, Ai, zr, zi };
  };

  Circuit.prototype._newton = function (ix, A, x0) {
    const nl = this._hasNL() && A.mode !== "s";
    let x = x0 && x0.length === ix.n ? Float64Array.from(x0) : new Float64Array(ix.n);
    A.lim = A.lim || {};
    if (!nl) {
      A.x = x;
      const M = this._stamp(ix, A), r = gauss(ix.n, M.Ar, M.Ai, M.zr, M.zi);
      return r ? { x: r.xr, xi: r.xi, ok: true, logdet: r.logdet, argdet: r.argdet } : null;
    }
    const vstep = A.vstep || 5, nn = ix.nodes.size, x00 = Float64Array.from(x), lim0 = { ...A.lim };
    // 포화 연산 증폭기: 정방향 꼴(vo = F(u))이 양되먹임에 강하고, 실패하면 역함수 꼴로 다시 푼다.
    const tries = this.els.some((e) => e.type === "OA" && e.opts.vsat != null) ? [false, true] : [false];
    let last = null;
    for (const inv of tries) {
      A.oaInv = inv;
      if (inv) { x = Float64Array.from(x00); A.lim = { ...lim0 }; }
      let ok = false, it = 0;
      for (; it < 400; it++) {
        A.x = x;
        const M = this._stamp(ix, A), r = gauss(ix.n, M.Ar, null, M.zr, null);
        if (!r) break;
        const xn = r.xr;
        let conv = true, mx = 0;
        for (let i = 0; i < nn; i++) mx = Math.max(mx, Math.abs(xn[i] - x[i]));
        const sc = mx > vstep ? vstep / mx : 1;
        for (let i = 0; i < ix.n; i++) { const d = xn[i] - x[i]; if (Math.abs(d) > 1e-9 + 1e-6 * Math.abs(xn[i])) conv = false; x[i] += sc * d; }
        if (conv && sc === 1 && !A.limActive) { ok = true; break; }
      }
      A.oaInv = false;
      if (ok) return { x, ok: true, it };
      last = it < 400 ? last : { x, ok: false };
    }
    return last;
  };

  function outOf(sol, out) {
    if (Array.isArray(out)) return sol.vd(out[0], out[1]);
    if (out && typeof out === "object") return sol.i(out.i);
    const m = /^i\((.+)\)$/.exec(out);
    return m ? sol.i(m[1]) : sol.v(out);
  }

  Circuit.prototype._sol = function (ix, A, x, xi) {
    const ck = this, cp = !!xi;
    const S = { ok: true, mode: A.mode, f: A.f, s: A.s, t: A.t, x, xi, ix };
    const zero = cp ? C.of(0, 0) : 0, nan = cp ? C.of(NaN, NaN) : NaN;
    const val = (k) => (k < 0 ? zero : cp ? C.of(x[k], xi[k]) : x[k]);
    S.v = (nm) => { nm = ck.node(nm); if (nm === "0") return zero; const k = ix.nodes.get(nm); return k == null ? nan : val(k); };
    S.vd = (a, b = "0") => (cp ? C.sub(S.v(a), S.v(b)) : S.v(a) - S.v(b));
    S.i = (name) => {
      const e = ck.by[name];
      if (!e) return nan;
      if (e.type === "D") {
        const vd = S.vd(e.nodes[0], e.nodes[1]);
        if (!cp) return diodeEval(e.opts, vd)[0];
        const vop = A.x ? (A.x[ix.nodes.get(e.nodes[0])] || 0) - (A.x[ix.nodes.get(e.nodes[1])] || 0) : 0;
        return C.scale(vd, diodeEval(e.opts, vop)[1]);
      }
      if (e.type === "M") {
        if (!cp) return mosI(e.opts, S.v(e.nodes[1]), S.v(e.nodes[0]), S.v(e.nodes[2]));
        return nan;
      }
      if (e.type === "K") return nan;
      if (e.type === "OA" || e.type === "T") return val(ix.br[e.name]);
      const X = ck._iexpr(name, ix, A);
      let re = X.c[0], im = X.c[1];
      for (const [k, gr, gi] of X.terms) { if (cp) { re += gr * x[k] - gi * xi[k]; im += gr * xi[k] + gi * x[k]; } else re += gr * x[k]; }
      return cp ? C.of(re, im) : re;
    };
    S.p = (name) => {
      const e = ck.by[name]; if (!e || e.nodes.length < 2) return NaN;
      const v = S.vd(e.nodes[0], e.nodes[1]), i = S.i(name);
      return cp ? 0.5 * C.mul(v, C.conj(i)).re : v * i;
    };
    S.S = (name) => { const e = ck.by[name]; return C.scale(C.mul(S.vd(e.nodes[0], e.nodes[1]), C.conj(S.i(name))), 0.5); };
    S.out = (o) => outOf(S, o);
    S.nodes = () => [...ix.nodes.keys()].filter((k) => !k.includes("#"));
    return S;
  };

  /** 직류 해석(동작점). o: {t: 이 시각의 전원·스위치 값, sources:[켤 전원], x0} */
  Circuit.prototype.dc = function (o = {}) {
    const ix = this._index("dc");
    const A = { mode: "dc", t: o.t, only: o.sources ? new Set(o.sources) : null, scale: 1, vstep: o.vstep, lim: {} };
    let r = this._newton(ix, A, o.x0);
    if (r && !r.ok && this._hasNL()) {
      let x = null;
      for (let k = 1; k <= 10; k++) { A.scale = k / 10; A.lim = {}; const q = this._newton(ix, A, x); if (!q) break; x = q.x; r = q; }
    }
    if (!r) return null;
    const sol = this._sol(ix, A, r.x, null);
    sol.ok = r.ok !== false;
    return sol;
  };
  Circuit.prototype.op = Circuit.prototype.dc;
  /** 교류(페이저) 해석, 진동수 f [Hz]. 비선형 소자가 있으면 동작점에서 선형화한 소신호 해석 */
  Circuit.prototype.ac = function (f, o = {}) { return this.sdomain(C.of(0, TAU * f), Object.assign({}, o, { f })); };
  /** 복소 진동수 s에서 풀기. o: {unit: 크기 1로 켤 전원 이름(나머지 끔), sources, f} */
  Circuit.prototype.sdomain = function (s, o = {}) {
    s = C.from(s);
    let opx = null;
    if (this._hasNL()) { const op = o.op || this.dc(); if (op) opx = op.x; }
    const ix = this._index("s");
    const A = { mode: "s", s, f: o.f, unit: o.unit, only: o.sources ? new Set(o.sources) : null, x: opx, lim: {} };
    const M = this._stamp(ix, A), r = gauss(ix.n, M.Ar, M.Ai, M.zr, M.zi);
    if (!r) return null;
    const sol = this._sol(ix, A, r.xr, r.xi);
    sol.logdet = r.logdet; sol.argdet = r.argdet;
    return sol;
  };
  Circuit.prototype._state = function (sol) {
    const st = { vc: {}, ic: {}, il: {}, vl: {} };
    for (const e of this.els) {
      if (e.type === "C") { st.vc[e.name] = sol.vd(e.nodes[0], e.nodes[1]); st.ic[e.name] = sol.i(e.name); }
      if (e.type === "L") { st.il[e.name] = sol.i(e.name); st.vl[e.name] = sol.vd(e.nodes[0], e.nodes[1]); }
    }
    return st;
  };
  Circuit.prototype._initSolve = function (st, t) {
    const ix = this._index("init");
    const A = { mode: "init", st, t, lim: {}, vstep: 5 };
    const r = this._newton(ix, A, null);
    if (!r) return null;
    const sol = this._sol(ix, A, r.x, null);
    sol.ok = r.ok !== false;
    return sol;
  };
  /**
   * 스위칭 순간의 값: t0 직전(직류 정상 상태, 0⁻)과 직후(커패시터 전압·인덕터 전류 연속, 0⁺).
   * 반환 {minus, plus, final}: 각각 v(), i(), vd() 를 가진 해. final은 t → ∞ 직류 정상 상태.
   */
  Circuit.prototype.init = function (t0 = 0) {
    const minus = this.dc({ t: t0 === 0 ? T0M : t0 - Math.abs(t0) * 1e-12 });
    if (!minus) return null;
    const plus = this._initSolve(this._state(minus), t0);
    return { minus, plus, final: this.final() };
  };
  Circuit.prototype.final = function () { return this.dc({ t: 1e300 }); };

  /**
   * 과도 해석. o: {dt, method:'trap'|'be', uic: true면 C·L의 ic에서 시작(아니면 0⁻ 직류 동작점),
   *  ic:{C1: v, L1: i}(덮어쓰기), tstart:기록 시작 시각, maxSteps}
   * 반환 R: R.t(배열), R.v(마디)·R.vd(a,b)·R.i(소자)·R.p(소자) → 배열, R.at(t) → 그 시각의 해(보간), R.ok
   * 스위치·계단 같은 불연속 시각에는 직전·직후 두 점을 같은 t로 기록한다.
   */
  Circuit.prototype.tran = function (tstop, o = {}) {
    tstop = Ckt.parseVal(tstop);
    let dt = o.dt != null ? Ckt.parseVal(o.dt) : tstop / 500;
    if (tstop / dt > (o.maxSteps || 200000)) dt = tstop / (o.maxSteps || 200000);
    const meth = o.method || "trap", ixT = this._index("tran");
    let st;
    const R = { t: [], V: {}, I: {}, ok: true, ck: this };
    const names = this.els.filter((e) => e.type !== "K").map((e) => e.name);
    const nodeList = [...ixT.nodes.keys()].filter((k) => !k.includes("#"));
    const tmin = o.tstart || 0;
    const rec = (t, sol) => {
      if (t < tmin) return;
      R.t.push(t);
      for (const nm of nodeList) (R.V[nm] || (R.V[nm] = [])).push(sol.v(nm));
      for (const nm of names) (R.I[nm] || (R.I[nm] = [])).push(sol.i(nm));
    };
    if (o.uic) {
      st = { vc: {}, ic: {}, il: {}, vl: {} };
      for (const e of this.els) {
        if (e.type === "C") { st.vc[e.name] = e.opts.ic ?? 0; st.ic[e.name] = 0; }
        if (e.type === "L") { st.il[e.name] = e.opts.ic ?? 0; st.vl[e.name] = 0; }
      }
      if (o.ic) for (const k in o.ic) { if (k in st.vc) st.vc[k] = o.ic[k]; if (k in st.il) st.il[k] = o.ic[k]; }
    } else {
      const m = this.dc({ t: T0M });
      if (!m) { R.ok = false; R.error = "t < 0 직류 동작점을 풀 수 없습니다(특이 행렬)"; return finishTran(R); }
      st = this._state(m);
      if (o.ic) for (const k in o.ic) { if (k in st.vc) st.vc[k] = o.ic[k]; if (k in st.il) st.il[k] = o.ic[k]; }
      if (o.minus !== false && !o.ic) rec(0, m);
    }
    const p0 = this._initSolve(st, 0);
    if (!p0) { R.ok = false; R.error = "t = 0⁺ 초기값을 풀 수 없습니다(특이 행렬)"; return finishTran(R); }
    rec(0, p0);
    let x = new Float64Array(ixT.n);
    for (const [nm, k] of ixT.nodes) x[k] = nm.includes("#") ? 0 : p0.v(nm);
    for (const e of this.els) if (e.type === "L") x[ixT.br[e.name]] = st.il[e.name];
    const bset = new Set();
    for (const e of this.els) {
      if (e.type === "V" || e.type === "I") for (const b of e.s.bps(tstop)) if (b > 0 && b < tstop) bset.add(b);
      if (e.type === "S") for (const b of e.at) if (b > 0 && b < tstop) bset.add(b);
    }
    const bl = [...bset].sort((a, b) => a - b);
    let t = 0, be = true, bi = 0, steps = 0;
    const lim = {};
    while (t < tstop * (1 - 1e-12) && steps < 4e5) {
      steps++;
      while (bi < bl.length && bl[bi] <= t + dt * 1e-9) bi++;
      let tn = t + dt, atB = false;
      if (bi < bl.length && bl[bi] <= tn + 0.05 * dt) { tn = bl[bi]; atB = true; bi++; }
      if (tn > tstop) tn = tstop;
      const h = tn - t;
      const A = { mode: "tran", h, meth: be ? "be" : meth, st, t: atB ? tn - h * 1e-9 : tn, lim, vstep: 5 };
      const r = this._newton(ixT, A, x);
      if (!r || !r.ok) { R.ok = false; R.error = "수렴 실패 t = " + tn; break; }
      x = r.x;
      const sol = this._sol(ixT, A, x, null);
      rec(tn, sol);
      st = this._state(sol);
      t = tn;
      if (atB) {
        const sp = this._initSolve(st, tn);
        if (sp) rec(tn, sp);
        be = true;
      } else be = false;
    }
    return finishTran(R);
  };
  function finishTran(R) {
    const ck = R.ck;
    R.v = (n) => { n = ck.node(n); return n === "0" ? R.t.map(() => 0) : R.V[n] || []; };
    R.vd = (a, b = "0") => { const A = R.v(a), B = R.v(b); return A.map((v, k) => v - B[k]); };
    R.i = (name) => R.I[name] || [];
    R.p = (name) => { const e = ck.by[name], v = R.vd(e.nodes[0], e.nodes[1]), i = R.i(name); return v.map((x, k) => x * i[k]); };
    /** 배열을 [t, y] 쌍으로 (SB.chart series용) */
    R.xy = (arr, sx = 1, sy = 1) => R.t.map((t, k) => [t * sx, arr[k] * sy]);
    R.idx = (time) => {
      const T = R.t; let lo = 0, hi = T.length - 1;
      if (!T.length) return -1;
      if (time >= T[hi]) return hi;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T[m] <= time) lo = m; else hi = m; }
      return lo;
    };
    R.sample = (arr, time) => {
      const k = R.idx(time); if (k < 0) return NaN;
      const T = R.t; if (k >= T.length - 1 || T[k + 1] === T[k]) return arr[k];
      const f = (time - T[k]) / (T[k + 1] - T[k]); return arr[k] + (arr[k + 1] - arr[k]) * f;
    };
    R.at = (time) => {
      const S = { t: time, mode: "tran" };
      S.v = (n) => (canon(n) === "0" ? 0 : R.sample(R.v(n), time));
      S.vd = (a, b = "0") => S.v(a) - S.v(b);
      S.i = (name) => R.sample(R.i(name), time);
      S.p = (name) => { const e = ck.by[name]; return S.vd(e.nodes[0], e.nodes[1]) * S.i(name); };
      return S;
    };
    R.max = (arr) => arr.reduce((m, v) => Math.max(m, v), -Infinity);
    R.min = (arr) => arr.reduce((m, v) => Math.min(m, v), Infinity);
    return R;
  }

  /** 테브난 등가: 단자 a(+)–b. o: {f: 교류 진동수(없으면 직류)} → {Vth, Rth|Zth, In} */
  Circuit.prototype.thevenin = function (a, b = "0", o = {}) {
    const ac = o.f != null, solve = (c) => (ac ? c.ac(o.f) : c.dc());
    const oc = solve(this);
    if (!oc) return null;
    const Vth = oc.vd(a, b);
    const z = this.clone().zeroSources();
    z.add(["I", "__Itest", b, a, ac ? { ac: 1 } : 1]);
    const zs = solve(z);
    const Zth = zs ? zs.vd(a, b) : NaN;
    return ac ? { Vth, Zth, In: C.div(Vth, Zth) } : { Vth, Rth: Zth, In: Vth / Zth };
  };
  /** 전달 함수 H(s) = 출력/입력. out: 마디 이름 | [a,b] | 'i(R1)'. 반환: s(복소) → 복소 */
  Circuit.prototype.tf = function (src, out) {
    return (s) => { const sol = this.sdomain(C.from(s), { unit: src }); return sol ? outOf(sol, out) : C.of(NaN, NaN); };
  };
  /** 진동수 배열에 대한 복소 응답 */
  Circuit.prototype.freqResp = function (src, out, freqs) {
    const H = this.tf(src, out);
    return freqs.map((f) => H(C.of(0, TAU * f)));
  };
  Circuit.prototype._rho = function () {
    const Rs = this.els.filter((e) => e.type === "R" && e.value > 0).map((e) => e.value);
    const Rg = Rs.length ? Math.exp(Rs.reduce((s, r) => s + Math.log(r), 0) / Rs.length) : 1;
    const ws = [];
    for (const e of this.els) { if (e.type === "C" && e.value > 0) ws.push(1 / (Rg * e.value)); if (e.type === "L" && e.value > 0) ws.push(Rg / e.value); }
    return ws.length ? Math.exp(ws.reduce((s, w) => s + Math.log(w), 0) / ws.length) : 1;
  };
  /**
   * 회로에서 전달 함수 다항식 뽑기(행렬식 표본 + 이산 푸리에). src 없으면 특성 다항식만.
   * 반환 {num, den, poles, zeros, k, H(s)}: den은 최고차 계수 1. 극·영점이 상쇄되면 둘 다 남을 수 있다.
   */
  Circuit.prototype.tfPoly = function (src, out, o = {}) {
    const nr = this.els.filter((e) => e.type === "C" || e.type === "L").length;
    const M = Math.max(8, 2 * (nr + 1)), rho = o.rho || this._rho();
    const D = [], Nn = [];
    let ref = null;
    for (let k = 0; k < M; k++) {
      const th = (TAU * (k + 0.37)) / M, s = C.of(rho * Math.cos(th), rho * Math.sin(th));
      const sol = this.sdomain(s, { unit: src ?? "__none__" });
      if (!sol) return null;
      if (ref == null) ref = sol.logdet;
      const d = C.polar(Math.exp(sol.logdet - ref), sol.argdet / D2R);
      D.push([th, d]);
      if (src != null) Nn.push([th, C.mul(outOf(sol, out), d)]);
    }
    const coef = (arr) => {
      const c = [];
      for (let m = 0; m < M; m++) { let re = 0; for (const [th, z] of arr) re += z.re * Math.cos(m * th) + z.im * Math.sin(m * th); c.push(re / M); }
      const mx = Math.max(...c.map(Math.abs)) || 1;
      let top = c.length - 1;
      while (top > 0 && Math.abs(c[top]) < 1e-9 * mx) top--;
      return c.slice(0, top + 1).map((x, m) => (Math.abs(x) < 1e-12 * mx ? 0 : x / Math.pow(rho, m))).reverse();
    };
    const den = coef(D), num = src != null ? coef(Nn) : [1];
    const lead = den[0];
    const dn = den.map((x) => x / lead), nm = num.map((x) => x / lead);
    // 행렬식 표본으로 얻은 계수의 잡음이 중근을 ±j(√잡음)로 벌린다 → 가까운 근을 평균으로 묶는다
    const tidy = (rs) => {
      const out = rs.map((q) => C.of(q.re, q.im)), done = new Set();
      for (let i = 0; i < out.length; i++) {
        if (done.has(i)) continue;
        const sc = Math.max(1e-300, C.abs(out[i])), grp = [i];
        for (let j = i + 1; j < out.length; j++) if (!done.has(j) && C.abs(C.sub(out[j], out[i])) < 2e-3 * sc) grp.push(j);
        if (grp.length < 2) continue;
        const m = C.scale(grp.reduce((a, j) => C.add(a, out[j]), C.of(0)), 1 / grp.length);
        if (Math.abs(m.im) < 1e-3 * sc) m.im = 0;
        for (const j of grp) { out[j] = C.of(m.re, m.im); done.add(j); }
      }
      return out;
    };
    const r = { num: P.trim(nm), den: dn, poles: tidy(P.roots(dn)), zeros: src != null ? tidy(P.roots(P.trim(nm))) : [] };
    r.k = r.num[0];
    r.H = (s) => C.div(P.eval(r.num, s), P.eval(r.den, s));
    return r;
  };
  Circuit.prototype.poles = function (o) { const r = this.tfPoly(null, null, o); return r ? r.poles : []; };
  /** 매개변수 훑기: ck.sweep('R1', [1e3, 2e3], (ck, v) => ck.dc().v('a')) → 결과 배열 (원래 값 복원) */
  Circuit.prototype.sweep = function (name, values, fn) {
    const old = this.get(name), out = values.map((v) => { this.set(name, v); return fn(this, v); });
    this.set(name, old);
    return out;
  };

  /* ======================================================================
     다항식(내림차순 계수), 근, 부분 분수, 역라플라스
     ====================================================================== */
  const P = (Ckt.poly = {});
  P.trim = (p) => { let i = 0; while (i < p.length - 1 && Math.abs(C.abs(p[i])) === 0) i++; return p.slice(i); };
  P.eval = (p, z) => { z = C.from(z); let r = C.of(0); for (const a of p) r = C.add(C.mul(r, z), a); return r; };
  P.evalReal = (p, x) => p.reduce((r, a) => r * x + a, 0);
  P.add = (a, b) => { const n = Math.max(a.length, b.length), out = []; for (let i = 0; i < n; i++) { const x = a[i - (n - a.length)] || 0, y = b[i - (n - b.length)] || 0; out.push(x + y); } return out; };
  P.scale = (a, k) => a.map((x) => x * k);
  P.mul = (a, b) => { const out = new Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => (out[i + j] += x * y))); return out; };
  P.deriv = (a) => { const n = a.length - 1; return n <= 0 ? [0] : a.slice(0, -1).map((x, i) => x * (n - i)); };
  /** 근에서 다항식(실수 계수, 켤레 쌍 가정) */
  P.fromRoots = (rs, k = 1) => { let p = [C.of(k)]; for (const r of rs) { const q = new Array(p.length + 1).fill(null).map(() => C.of(0)); p.forEach((c, i) => { q[i] = C.add(q[i], c); q[i + 1] = C.sub(q[i + 1], C.mul(c, r)); }); p = q; } return p.map((c) => c.re); };
  /** 몫과 나머지 [q, r] */
  P.divmod = (a, b) => {
    a = P.trim(a).slice(); b = P.trim(b);
    if (a.length < b.length) return [[0], a];
    const q = new Array(a.length - b.length + 1).fill(0);
    for (let i = 0; i < q.length; i++) { const f = a[i] / b[0]; q[i] = f; for (let j = 0; j < b.length; j++) a[i + j] -= f * b[j]; }
    const r = a.slice(q.length);
    return [q, r.length ? r : [0]];
  };
  /** 근(복소 배열). 아베르트 반복 + 뉴턴 다듬기. 실근은 im = 0으로 정리. */
  P.roots = function (p) {
    const zeros = [];
    { let q = P.trim(p.map(Number)); let nz = 0; while (q.length > 1 && q[q.length - 1] === 0) { q = q.slice(0, -1); nz++; } for (let i = 0; i < nz; i++) zeros.push(C.of(0)); p = q; }
    const n = p.length - 1;
    if (n < 1) return zeros;
    const a = p.map((x) => x / p[0]);
    let out;
    if (n === 1) out = [C.of(-a[1])];
    else if (n === 2) {
      const b = a[1], c = a[2], d = b * b - 4 * c;
      if (d >= 0) { const q = -0.5 * (b + Math.sign(b || 1) * Math.sqrt(d)); out = [C.of(q), C.of(q !== 0 ? c / q : 0)]; }
      else out = [C.of(-b / 2, Math.sqrt(-d) / 2), C.of(-b / 2, -Math.sqrt(-d) / 2)];
    } else {
      const R = Math.pow(Math.abs(a[n]) || 1, 1 / n) || 1;
      let z = Array.from({ length: n }, (_, k) => C.polar(R * (1 + 0.1 * (k % 3)), (360 * k) / n + 23));
      const dp = P.deriv(a);
      for (let it = 0; it < 800; it++) {
        let done = true;
        for (let i = 0; i < n; i++) {
          const pz = P.eval(a, z[i]), dz = P.eval(dp, z[i]);
          if (C.abs(pz) === 0) continue;
          const ratio = C.div(pz, dz);
          let sum = C.of(0);
          for (let j = 0; j < n; j++) if (j !== i) sum = C.add(sum, C.inv(C.sub(z[i], z[j])));
          const w = C.div(ratio, C.sub(1, C.mul(ratio, sum)));
          if (!isFinite(w.re) || !isFinite(w.im)) { z[i] = C.add(z[i], C.of(1e-3 * R, 1e-3 * R)); done = false; continue; }
          z[i] = C.sub(z[i], w);
          if (C.abs(w) > 1e-14 * Math.max(C.abs(z[i]), 1e-300)) done = false;
        }
        if (done) break;
      }
      out = z;
    }
    out = out.map((r) => { const m = C.abs(r); return Math.abs(r.im) < 1e-8 * Math.max(m, 1e-300) ? C.of(r.re, 0) : r; });
    // 켤레 쌍 맞추기
    for (const r of out) if (r.im > 0) { const j = out.findIndex((q) => q !== r && Math.abs(q.re - r.re) < 1e-6 * C.abs(r) && Math.abs(q.im + r.im) < 1e-6 * C.abs(r)); if (j >= 0) { out[j].re = r.re; out[j].im = -r.im; } }
    return zeros.concat(out).sort((u, v) => u.re - v.re || v.im - u.im);
  };
  function shiftTaylor(p, z0, m) {
    // p(z0 + ε)의 오름차순 계수 m개 (복소)
    let q = p.map((c) => C.from(c));
    const out = [];
    for (let j = 0; j < m; j++) {
      if (!q.length) { out.push(C.of(0)); continue; }
      const nq = []; let acc = C.of(0);
      for (const c of q) { acc = C.add(C.mul(acc, z0), c); nq.push(acc); }
      out.push(nq.pop()); q = nq;
    }
    return out;
  }
  /**
   * 부분 분수: N(s)/D(s) = Σ r/(s−p)^m + k(s).
   * 반환 {terms:[{p, m, r}], k:[직접항 계수], poles:[{p, mult}]}
   */
  Ckt.residue = function (num, den, o = {}) {
    num = P.trim(num.map(Number)); den = P.trim(den.map(Number));
    let k = [];
    if (num.length >= den.length) { const [q, r] = P.divmod(num, den); k = q; num = r; }
    const roots = P.roots(den), tol = o.tol || 2e-4;
    const groups = [];
    for (const r of roots) {
      const g = groups.find((g) => C.abs(C.sub(g.sum.length ? C.scale(g.sum.reduce((a, b) => C.add(a, b)), 1 / g.sum.length) : r, r)) < tol * Math.max(1, C.abs(r)));
      if (g) g.sum.push(r); else groups.push({ sum: [r] });
    }
    const mean = (g) => C.scale(g.sum.reduce((a, b) => C.add(a, b)), 1 / g.sum.length);
    groups.sort((a, b) => mean(b).re - mean(a).re || mean(b).im - mean(a).im);
    const terms = [];
    for (const g of groups) {
      const m = g.sum.length, p = C.scale(g.sum.reduce((a, b) => C.add(a, b)), 1 / m);
      // 중근은 수치 근이 1e-8–1e-5쯤 흩어진다 → 허수부와 정수 근을 다듬는다
      const sc = Math.max(1, C.abs(p)), snap = (x) => { const r = Math.round(x); return Math.abs(x - r) < 1e-7 * sc ? r : x; };
      if (Math.abs(p.im) < 1e-6 * sc) p.im = 0;
      p.re = snap(p.re); p.im = snap(p.im);
      let Q = [C.of(den[0])];
      for (const h of groups) if (h !== g) { const ph = C.scale(h.sum.reduce((a, b) => C.add(a, b)), 1 / h.sum.length); for (let i = 0; i < h.sum.length; i++) { const nq = Q.map(() => C.of(0)).concat([C.of(0)]); Q.forEach((c, j) => { nq[j] = C.add(nq[j], c); nq[j + 1] = C.sub(nq[j + 1], C.mul(c, ph)); }); Q = nq; } }
      const Nt = shiftTaylor(num, p, m), Qt = shiftTaylor(Q, p, m);
      const G = [];
      for (let j = 0; j < m; j++) { let s = Nt[j]; for (let i = 1; i <= j; i++) s = C.sub(s, C.mul(Qt[i], G[j - i])); G.push(C.div(s, Qt[0])); }
      for (let j = 0; j < m; j++) terms.push({ p, m: m - j, r: G[j] });
    }
    return { terms, k: P.trim(k.length ? k : [0]), poles: groups.map((g) => ({ p: C.scale(g.sum.reduce((a, b) => C.add(a, b)), 1 / g.sum.length), mult: g.sum.length })) };
  };
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  /**
   * 역라플라스(유리 함수). 반환 {f(t), terms, k, tex}: f는 t ≥ 0에서 값(임펄스 항 제외),
   * tex는 "2e^{-t} - e^{-2t}" 같은 식(켤레 극은 e^{σt}(A\cos ωt + B\sin ωt)로 묶음).
   * o: {digits:4, v:'t', u:false(u(t) 붙이기)}
   */
  Ckt.ilaplace = function (num, den, o = {}) {
    const R = Ckt.residue(num, den, o), d = o.digits || 4, tv = o.v || "t";
    const f = (t) => {
      if (t < 0) return 0;
      let s = 0;
      for (const T of R.terms) { const e = C.mul(T.r, C.exp(C.scale(T.p, t))); s += (e.re * Math.pow(t, T.m - 1)) / fact(T.m - 1); }
      return s;
    };
    const parts = [];
    const n = (x) => Ckt.num(x, d);
    const tpow = (m) => (m === 1 ? "" : m === 2 ? tv : `${tv}^{${m - 1}}`);
    const expo = (s) => { if (Math.abs(s) < 1e-12) return ""; const ns = n(s); return `e^{${ns === "-1" ? "-" : ns === "1" ? "" : ns}${tv}}`; };
    const used = new Set();
    for (const T of R.terms) {
      if (used.has(T)) continue;
      const m = T.m, fm = fact(m - 1);
      if (T.p.im === 0) {
        const c = T.r.re / fm;
        if (Math.abs(c) < 1e-12) continue;
        parts.push({ c, body: tpow(m) + expo(T.p.re) });
      } else if (T.p.im > 0) {
        const pair = R.terms.find((q) => q !== T && q.m === m && Math.abs(q.p.re - T.p.re) < 1e-9 * C.abs(T.p) && Math.abs(q.p.im + T.p.im) < 1e-9 * C.abs(T.p));
        if (pair) used.add(pair);
        const A = (2 * T.r.re) / fm, B = (-2 * T.r.im) / fm, w = T.p.im, wt = `${n(w) === "1" ? "" : n(w)}${tv}`;
        const inner = [];
        if (Math.abs(A) > 1e-12) inner.push({ c: A, b: `\\cos ${wt}` });
        if (Math.abs(B) > 1e-12) inner.push({ c: B, b: `\\sin ${wt}` });
        if (!inner.length) continue;
        const pre = tpow(m) + expo(T.p.re);
        if (inner.length === 1) parts.push({ c: inner[0].c, body: pre + inner[0].b });
        else {
          const s = inner.map((q, i) => { const a = Math.abs(q.c), cs = n(a) === "1" ? "" : n(a); return (i === 0 ? (q.c < 0 ? "-" : "") : q.c < 0 ? " - " : " + ") + cs + q.b; }).join("");
          parts.push({ c: 1, body: `${pre}\\left(${s}\\right)` });
        }
      }
    }
    let tex = parts.map((q, i) => { const a = Math.abs(q.c), cs = q.body && n(a) === "1" ? "" : n(a); return (i === 0 ? (q.c < 0 ? "-" : "") : q.c < 0 ? " - " : " + ") + cs + q.body; }).join("") || "0";
    const kk = R.k.filter((x) => Math.abs(x) > 1e-12);
    if (kk.length) {
      const imp = R.k.map((c, i) => { const ord = R.k.length - 1 - i; if (Math.abs(c) < 1e-12) return ""; const dd = ord === 0 ? "\\delta(t)" : ord === 1 ? "\\delta'(t)" : `\\delta^{(${ord})}(t)`; return `${c < 0 ? " - " : " + "}${n(Math.abs(c)) === "1" ? "" : n(Math.abs(c))}${dd}`; }).join("");
      tex = (tex === "0" ? "" : tex) + imp;
      tex = tex.replace(/^ \+ /, "").replace(/^ - /, "-");
    }
    if (o.u && tex !== "0") tex = parts.length > 1 || kk.length ? `\\left(${tex}\\right)u(${tv})` : `${tex}\\,u(${tv})`;
    return { f, terms: R.terms, k: R.k, tex };
  };
  /** 유리 함수의 계단 응답·임펄스 응답 함수 */
  Ckt.stepResponse = (num, den) => Ckt.ilaplace(num, P.mul(den, [1, 0])).f;
  Ckt.impulseResponse = (num, den) => Ckt.ilaplace(num, den).f;
  /** 다항식 TeX: [1,3,2] → "s^{2} + 3s + 2" */
  P.tex = function (p, v = "s", d = 4) {
    p = P.trim(p); const n = p.length - 1, out = [];
    p.forEach((c, i) => {
      const e = n - i; if (Math.abs(c) < 1e-14) return;
      const a = Math.abs(c), cs = e > 0 && Math.abs(a - 1) < 1e-12 ? "" : Ckt.num(a, d), vv = e === 0 ? "" : e === 1 ? v : `${v}^{${e}}`;
      out.push((out.length ? (c < 0 ? " - " : " + ") : c < 0 ? "-" : "") + cs + vv);
    });
    return out.join("") || "0";
  };

  /* ======================================================================
     푸리에
     ====================================================================== */
  /** 제자리 FFT(길이 2의 거듭제곱). inverse면 역변환(1/N 포함) */
  Ckt.fft = function (re, im, inverse = false) {
    const n = re.length;
    for (let i = 1, j = 0; i < n; i++) { let bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
    for (let len = 2; len <= n; len <<= 1) {
      const ang = ((inverse ? 2 : -2) * PI) / len, wr = Math.cos(ang), wi = Math.sin(ang);
      for (let i = 0; i < n; i += len) {
        let cr = 1, ci = 0;
        for (let j = 0; j < len / 2; j++) {
          const ar = re[i + j], ai = im[i + j], br = re[i + j + len / 2] * cr - im[i + j + len / 2] * ci, bi = re[i + j + len / 2] * ci + im[i + j + len / 2] * cr;
          re[i + j] = ar + br; im[i + j] = ai + bi; re[i + j + len / 2] = ar - br; im[i + j + len / 2] = ai - bi;
          const t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
        }
      }
    }
    if (inverse) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
    return [re, im];
  };
  /**
   * 주기 T 함수의 푸리에 급수(수치, 중점 규칙). f(t) = a0 + Σ [a_n cos nω₀t + b_n sin nω₀t] = a0 + Σ A_n cos(nω₀t + φ_n)
   * 반환 {a0, a[], b[], amp[], ph[](도), w0, rms, synth(t, N)}  (배열 첨자 n = 1..N, [0]은 비움)
   */
  Ckt.fourier = function (fn, T, N = 15, o = {}) {
    const M = o.samples || 4096, w0 = TAU / T, a = new Array(N + 1).fill(0), b = new Array(N + 1).fill(0);
    let a0 = 0, sq = 0;
    for (let k = 0; k < M; k++) {
      const t = ((k + 0.5) * T) / M, v = fn(t);
      a0 += v; sq += v * v;
      for (let n = 1; n <= N; n++) { a[n] += v * Math.cos(n * w0 * t); b[n] += v * Math.sin(n * w0 * t); }
    }
    a0 /= M;
    for (let n = 1; n <= N; n++) { a[n] = (2 * a[n]) / M; b[n] = (2 * b[n]) / M; if (Math.abs(a[n]) < 1e-12) a[n] = 0; if (Math.abs(b[n]) < 1e-12) b[n] = 0; }
    const amp = a.map((x, n) => (n ? Math.hypot(x, b[n]) : 0)), ph = a.map((x, n) => (n ? Math.atan2(-b[n], x) / D2R : 0));
    const synth = (t, NN = N) => { let s = a0; for (let n = 1; n <= Math.min(NN, N); n++) s += a[n] * Math.cos(n * w0 * t) + b[n] * Math.sin(n * w0 * t); return s; };
    return { a0, a, b, amp, ph, w0, T, rms: Math.sqrt(sq / M), synth };
  };
  /** 전고조파 왜곡: amp[1]은 기본파 */
  Ckt.thd = (amp) => Math.sqrt(amp.slice(2).reduce((s, x) => s + x * x, 0)) / amp[1];
  /** 주기 파형 만들기 → f(t) */
  Ckt.wave = {
    /** 사각파: 처음 duty·T 동안 A, 나머지 low(기본 −A) */
    square: ({ A = 1, T = 1, duty = 0.5, low } = {}) => (t) => { const x = (((t % T) + T) % T) / T; return x < duty ? A : low ?? -A; },
    /** 삼각파: t=0에서 −A, T/2에서 +A */
    tri: ({ A = 1, T = 1 } = {}) => (t) => { const x = (((t % T) + T) % T) / T; return x < 0.5 ? -A + 4 * A * x : 3 * A - 4 * A * x; },
    /** 톱니파: 0 → A로 한 주기 동안 증가 */
    saw: ({ A = 1, T = 1 } = {}) => (t) => A * ((((t % T) + T) % T) / T),
    /** 반파 정류 사인: 앞 반주기만 A sin */
    halfRect: ({ A = 1, T = 1 } = {}) => (t) => { const x = (((t % T) + T) % T) / T; return x < 0.5 ? A * Math.sin(TAU * x) : 0; },
    /** 전파 정류 사인 (출력 주기 T): A|sin(πt/T)| */
    fullRect: ({ A = 1, T = 1 } = {}) => (t) => A * Math.abs(Math.sin((PI * t) / T)),
    /** 펄스열: 주기 T, 폭 w, 높이 A */
    pulse: ({ A = 1, T = 1, w = 0.1 } = {}) => (t) => ((((t % T) + T) % T) < w ? A : 0),
  };

  /* ======================================================================
     2포트
     ====================================================================== */
  const M2 = {
    det: (m) => C.sub(C.mul(m[0][0], m[1][1]), C.mul(m[0][1], m[1][0])),
    mul: (a, b) => [[C.add(C.mul(a[0][0], b[0][0]), C.mul(a[0][1], b[1][0])), C.add(C.mul(a[0][0], b[0][1]), C.mul(a[0][1], b[1][1]))], [C.add(C.mul(a[1][0], b[0][0]), C.mul(a[1][1], b[1][0])), C.add(C.mul(a[1][0], b[0][1]), C.mul(a[1][1], b[1][1]))]],
    add: (a, b) => a.map((r, i) => r.map((x, j) => C.add(x, b[i][j]))),
    from: (m) => m.map((r) => r.map((x) => C.from(x))),
  };
  /**
   * 2포트 파라미터. 형식 'z','y','h','g','abcd'(=전송 T), 's'(기준 임피던스 Z0).
   * 관례: I1, I2는 포트로 들어가는 방향. ABCD: V1 = A V2 − B I2, I1 = C V2 − D I2.
   */
  Ckt.tp = {
    toABCD(m, t, Z0 = 50) {
      m = M2.from(m); const [[a, b], [c, d]] = m, D = M2.det(m), q = C.div;
      switch (t) {
        case "abcd": case "t": return m;
        case "z": return [[q(a, c), q(D, c)], [q(1, c), q(d, c)]];
        case "y": return [[q(C.neg(d), c), q(-1, c)], [q(C.neg(D), c), q(C.neg(a), c)]];
        case "h": return [[q(C.neg(D), c), q(C.neg(a), c)], [q(C.neg(d), c), q(-1, c)]];
        case "g": return [[q(1, c), q(d, c)], [q(a, c), q(D, c)]];
        case "s": {
          const s11 = a, s12 = b, s21 = c, s22 = d, den = C.scale(s21, 2), x = C.mul(s12, s21);
          return [[q(C.add(C.mul(C.add(1, s11), C.sub(1, s22)), x), den), C.scale(q(C.sub(C.mul(C.add(1, s11), C.add(1, s22)), x), den), Z0)],
                  [C.scale(q(C.sub(C.mul(C.sub(1, s11), C.sub(1, s22)), x), den), 1 / Z0), q(C.add(C.mul(C.sub(1, s11), C.add(1, s22)), x), den)]];
        }
        default: throw new Error("Ckt.tp: 형식 " + t);
      }
    },
    fromABCD(T, t, Z0 = 50) {
      T = M2.from(T); const [[A, B], [Cc, D]] = T, dT = M2.det(T), q = C.div;
      switch (t) {
        case "abcd": case "t": return T;
        case "z": return [[q(A, Cc), q(dT, Cc)], [q(1, Cc), q(D, Cc)]];
        case "y": return [[q(D, B), q(C.neg(dT), B)], [q(-1, B), q(A, B)]];
        case "h": return [[q(B, D), q(dT, D)], [q(-1, D), q(Cc, D)]];
        case "g": return [[q(Cc, A), q(C.neg(dT), A)], [q(1, A), q(B, A)]];
        case "s": {
          const Bz = C.scale(B, 1 / Z0), Cz = C.scale(Cc, Z0), den = C.add(C.add(A, Bz), C.add(Cz, D));
          return [[q(C.sub(C.add(A, Bz), C.add(Cz, D)), den), q(C.scale(dT, 2), den)], [q(2, den), q(C.add(C.sub(Bz, A), C.sub(D, Cz)), den)]];
        }
        default: throw new Error("Ckt.tp: 형식 " + t);
      }
    },
    convert(m, from, to, Z0 = 50) { return Ckt.tp.fromABCD(Ckt.tp.toABCD(m, from, Z0), to, Z0); },
    /** 종속 연결(ABCD 곱) */
    cascade(...Ts) { return Ts.map(M2.from).reduce((a, b) => M2.mul(a, b)); },
    /** 직렬 연결은 z 합, 병렬 연결은 y 합 */
    add(a, b) { return M2.add(M2.from(a), M2.from(b)); },
    /** 종단된 2포트(ABCD): {Zin, Zout, Av = V2/V1, Ai = I2/I1, Avs = V2/Vs} */
    terminated(T, { ZL = Infinity, Zs = 0 } = {}) {
      T = M2.from(T); const [[A, B], [Cc, D]] = T, zl = C.from(ZL), zs = C.from(Zs), inf = !isFinite(C.abs(zl));
      const Zin = inf ? C.div(A, Cc) : C.div(C.add(C.mul(A, zl), B), C.add(C.mul(Cc, zl), D));
      const Zout = C.div(C.add(C.mul(D, zs), B), C.add(C.mul(Cc, zs), A));
      const Av = inf ? C.inv(A) : C.div(zl, C.add(C.mul(A, zl), B));
      const Ai = inf ? C.of(0) : C.neg(C.inv(C.add(C.mul(Cc, zl), D)));
      const Avs = C.mul(Av, C.div(Zin, C.add(Zin, zs)));
      return { Zin, Zout, Av, Ai, Avs };
    },
    /** 행렬 보기 좋게 */
    str(m, d = 3) { return M2.from(m).map((r) => r.map((x) => C.str(x, d)).join(", ")).join(" ; "); },
  };
  /**
   * 회로에서 2포트 파라미터 측정(개방·단락 시험으로 ABCD를 잰 뒤 변환).
   * Ckt.twoPort(ck, ['1','0'], ['2','0'], {type:'z', f}) → 2×2 복소 행렬
   */
  Ckt.twoPort = function (ck, port1, port2, o = {}) {
    const ac = o.f != null, solve = (c) => (ac ? c.ac(o.f) : c.dc()), u = ac ? { ac: 1 } : 1;
    const [p1, n1] = port1.map(canon), [p2, n2] = port2.map(canon);
    const c1 = ck.clone().zeroSources(); c1.add(["V", "__V1", p1, n1, u]);
    const s1 = solve(c1);
    const c2 = ck.clone().zeroSources(); c2.add(["I", "__I1", n1, p1, u]); c2.add(["W", "__S2", p2, n2]);
    const s2 = solve(c2);
    if (!s1 || !s2) return null;
    const V2o = C.from(s1.vd(p2, n2)), I1o = C.neg(C.from(s1.i("__V1")));
    const V1s = C.from(s2.vd(p1, n1)), I2s = C.neg(C.from(s2.i("__S2")));
    const T = [[C.inv(V2o), C.neg(C.div(V1s, I2s))], [C.div(I1o, V2o), C.neg(C.inv(I2s))]];
    return Ckt.tp.fromABCD(T, o.type || "z", o.Z0 || 50);
  };

  /* ======================================================================
     3상 회로(실횻값 페이저)
     ====================================================================== */
  /**
   * Ckt.threePhase({Vp:120, seq:'abc'|'acb', load:'Y'|'D', Z:'10+5j' | [Za,Zb,Zc], Zline, neutral:true, Zn, f:60})
   * Y 전원(상전압 Vp∠0, ∠∓120°). 반환: 상·선간 전압, 선전류 Ia·Ib·Ic, 중성선 In, 부하 상전류, 상별 복소 전력, 합, 역률, 2전력계 W1·W2(공통선 c)
   */
  Ckt.threePhase = function (o = {}) {
    const Vp = o.Vp ?? 120, sg = (o.seq || "abc") === "abc" ? -1 : 1, z = (x) => Ckt.parseCx(x ?? 0);
    const Zl = z(o.Zline), ZL = Array.isArray(o.Z) ? o.Z.map(z) : [z(o.Z), z(o.Z), z(o.Z)], delta = /^d/i.test(o.load || "Y");
    const L = [["V", "Va", "a", "0", { ac: Vp, ph: 0 }], ["V", "Vb", "b", "0", { ac: Vp, ph: sg * 120 }], ["V", "Vc", "c", "0", { ac: Vp, ph: -sg * 120 }]];
    const ln = ["La", "Lb", "Lc"];
    [["a", "A"], ["b", "B"], ["c", "C"]].forEach(([x, X], i) => L.push(C.abs(Zl) > 0 ? ["Z", ln[i], x, X, Zl] : ["W", ln[i], x, X]));
    const ph = delta ? [["ZAB", "A", "B"], ["ZBC", "B", "C"], ["ZCA", "C", "A"]] : [["ZA", "A", "N"], ["ZB", "B", "N"], ["ZC", "C", "N"]];
    ph.forEach(([nm, x, y], i) => L.push(["Z", nm, x, y, ZL[i]]));
    if (!delta && o.neutral !== false) { const Zn = z(o.Zn); L.push(C.abs(Zn) > 0 ? ["Z", "Zn", "N", "0", Zn] : ["W", "Zn", "N", "0"]); }
    const ck = Ckt.circuit(L), s = ck.ac(o.f ?? 60);
    const I = (n) => C.from(s.i(n)), V = (a, b = "0") => C.from(s.vd(a, b));
    const Sx = ph.map(([nm, x, y]) => C.mul(V(x, y), C.conj(I(nm))));
    const St = Sx.reduce((a, b) => C.add(a, b)), Sl = ln.map((nm, i) => C.mul(V(["a", "b", "c"][i], ["A", "B", "C"][i]), C.conj(I(nm))));
    const Ss = ["Va", "Vb", "Vc"].map((nm) => C.neg(C.mul(V(nm === "Va" ? "a" : nm === "Vb" ? "b" : "c"), C.conj(I(nm)))));
    return {
      ckt: ck, sol: s,
      Van: V("a"), Vbn: V("b"), Vcn: V("c"), Vab: V("a", "b"), Vbc: V("b", "c"), Vca: V("c", "a"),
      VAN: delta ? null : V("A", "N"), VBN: delta ? null : V("B", "N"), VCN: delta ? null : V("C", "N"),
      VAB: V("A", "B"), VBC: V("B", "C"), VCA: V("C", "A"), VNn: delta ? null : V("N"),
      Ia: I("La"), Ib: I("Lb"), Ic: I("Lc"), In: !delta && o.neutral !== false ? I("Zn") : C.of(0),
      Iph: ph.map(([nm]) => I(nm)), Sph: Sx, S: St, P: St.re, Q: St.im, pf: St.re / C.abs(St),
      Sline: Sl, Ssource: Ss.reduce((a, b) => C.add(a, b)),
      W1: C.mul(V("a", "c"), C.conj(I("La"))).re, W2: C.mul(V("b", "c"), C.conj(I("Lb"))).re,
    };
  };

  /* ======================================================================
     보드 선도·페이저도·극–영점 그림
     ====================================================================== */
  /** a부터 b까지 로그 간격 n점 */
  Ckt.logspace = (a, b, n = 200) => Array.from({ length: n }, (_, i) => a * Math.pow(b / a, i / (n - 1)));
  Ckt.linspace = (a, b, n = 200) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
  /** H: f(Hz) → 복소. 반환 {f, H, mag, db, ph(도, 펼침)} */
  Ckt.bode = function (H, freqs) {
    const Hs = freqs.map((f) => C.from(H(f)));
    const mag = Hs.map((h) => C.abs(h)), db = mag.map((m) => 20 * Math.log10(m));
    const ph = []; let prev = null;
    for (const h of Hs) { let p = C.deg(h); if (prev != null) { while (p - prev > 180) p -= 360; while (p - prev < -180) p += 360; } ph.push(p); prev = p; }
    return { f: freqs, H: Hs, mag, db, ph };
  };
  /** 진동수 문자열: 1.5 kHz */
  const fFmt = (v) => Ckt.fmt(v, "", 2).replace(" ", "");
  /**
   * 보드 선도(크기 dB + 위상) 그리기. box 없으면 캔버스 전체.
   * o: {f:[fmin,fmax], db:[lo,hi], ph:[lo,hi], traces:[{data: Ckt.bode(...) , color, width, dash}], phase:true,
   *     vlines:[{x: f, label, color}], points:[{f, db, color, label}], fLabel:'진동수 (Hz)', omega: true면 축을 rad/s로 표시}
   * 반환 {mag, ph}: 각 SB.chart 반환값(X, Y, box)
   */
  Ckt.bodePlot = function (ctx, box, o) {
    const dpr = (ctx.getTransform && ctx.getTransform().a) || 1, W = ctx.canvas.width / dpr, H = ctx.canvas.height / dpr;
    box = box || { x: 0, y: 0, w: W, h: H };
    const showPh = o.phase !== false, gap = 20, l = 58, r = 14;
    const h1 = showPh ? (box.h - 46 - 10 - gap) * 0.55 : box.h - 46 - 10;
    const top = { x: box.x + l, y: box.y + 10, w: box.w - l - r, h: h1 };
    const xFmt = o.omega ? fFmt : (v) => fFmt(v);
    const mk = (key) => (o.traces || []).map((t) => ({ data: t.data.f.map((f, i) => [f, t.data[key][i]]), color: t.color, width: t.width || 2, dash: t.dash }));
    const magC = SB.chart(ctx, top, { x: o.f, y: o.db, logX: true, yLabel: o.dbLabel || "|H| (dB)", series: mk("db"), vlines: o.vlines, hlines: o.hlines, xFmt: showPh ? () => "" : xFmt, xLabel: showPh ? "" : o.fLabel || "진동수 f (Hz)", points: (o.points || []).map((p) => ({ x: p.f, y: p.db, color: p.color, r: p.r, label: p.label })) });
    let phC = null;
    if (showPh) {
      const bot = { x: top.x, y: top.y + top.h + gap, w: top.w, h: box.h - top.h - gap - 46 - 10 };
      const pr = o.ph || [-180, 180], span = pr[1] - pr[0], step = span > 360 ? 90 : span > 180 ? 45 : span > 90 ? 30 : 15;
      const yt = []; for (let v = Math.ceil(pr[0] / step) * step; v <= pr[1] + 1e-9; v += step) yt.push(v);
      phC = SB.chart(ctx, bot, { x: o.f, y: pr, logX: true, yLabel: o.phLabel || "위상 (°)", series: mk("ph"), vlines: (o.vlines || []).map((v) => Object.assign({}, v, { label: "" })), yTicks: yt, xFmt, xLabel: o.fLabel || "진동수 f (Hz)", points: (o.phPoints || []).map((p) => ({ x: p.f, y: p.ph, color: p.color, r: p.r, label: p.label })) });
    }
    return { mag: magC, ph: phC };
  };
  function getPal(o) {
    if (o && o.pal) return o.pal;
    if (root.SB && root.document) {
      const p = SB.palette();
      return { line: p.text, dim: p.dim, faint: p.faint, acc: p.accent, acc2: p.accent2, bg: p.bg, ok: p.ok, warn: p.warn, bad: p.bad, grid: p.grid, axis: p.axis, font: SB.color("font") || "sans-serif", mono: SB.color("mono") || "monospace" };
    }
    return { line: "#222", dim: "#666", faint: "#999", acc: "#15803d", acc2: "#b45309", bg: "#fff", ok: "#15803d", warn: "#b45309", bad: "#dc2626", grid: "#e5e7eb", axis: "#9ca3af", font: "sans-serif", mono: "monospace" };
  }
  Ckt.pal = getPal;
  function arrowHead(ctx, x1, y1, x2, y2, size, color) {
    const a = Math.atan2(y2 - y1, x2 - x1);
    ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - size * Math.cos(a - 0.42), y2 - size * Math.sin(a - 0.42));
    ctx.lineTo(x2 - size * Math.cos(a + 0.42), y2 - size * Math.sin(a + 0.42));
    ctx.closePath(); ctx.fill();
  }
  function arrowLine(ctx, x1, y1, x2, y2, o) {
    const len = Math.hypot(x2 - x1, y2 - y1); if (len < 0.5) return;
    const hs = Math.min(o.head || 9, len * 0.6), a = Math.atan2(y2 - y1, x2 - x1);
    ctx.save(); ctx.strokeStyle = o.color; ctx.lineWidth = o.width || 2; ctx.lineCap = "round";
    if (o.dash) ctx.setLineDash(o.dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * hs * 0.8, y2 - Math.sin(a) * hs * 0.8); ctx.stroke();
    ctx.setLineDash([]); arrowHead(ctx, x1, y1, x2, y2, hs, o.color); ctx.restore();
  }
  Ckt.arrow = arrowLine;
  /**
   * 페이저도. items: [{z, label, color, from(복소, 시작점), width, dash, labelOffset(px, 기본 12; 끌기 손잡이가 있으면 24쯤)}]
   * o: {scale: 최대 크기(없으면 자동), rot: 회전각(rad, 모든 페이저에 e^{jθ}), proj: 실수축 투영선, circles: 눈금 원 수, origin:[px,py]}
   * 반환 {X(z), Y(z), sc, ox, oy, toZ(px,py)}
   */
  Ckt.phasorPlot = function (ctx, box, items, o = {}) {
    const pal = getPal(o), dpr = (ctx.getTransform && ctx.getTransform().a) || 1;
    box = box || { x: 0, y: 0, w: ctx.canvas.width / dpr, h: ctx.canvas.height / dpr };
    const rot = o.rot || 0, R = C.of(Math.cos(rot), Math.sin(rot));
    const tip = (it) => C.add(C.mul(C.from(it.from || 0), R), C.mul(C.from(it.z), R));
    const mx = o.scale || Math.max(1e-30, ...items.map((it) => Math.max(C.abs(tip(it)), C.abs(C.from(it.from || 0))))) * 1.12;
    const ox = o.origin ? o.origin[0] : box.x + box.w / 2, oy = o.origin ? o.origin[1] : box.y + box.h / 2;
    const sc = (Math.min(box.w, box.h) / 2 - 14) / mx;
    const X = (z) => ox + C.from(z).re * sc, Y = (z) => oy - C.from(z).im * sc;
    ctx.save();
    ctx.strokeStyle = pal.grid; ctx.lineWidth = 1;
    const nc = o.circles ?? 2;
    for (let k = 1; k <= nc; k++) { ctx.beginPath(); ctx.arc(ox, oy, (k / nc) * mx * sc, 0, TAU); ctx.stroke(); }
    ctx.strokeStyle = pal.axis;
    ctx.beginPath(); ctx.moveTo(box.x + 4, oy); ctx.lineTo(box.x + box.w - 4, oy); ctx.moveTo(ox, box.y + 4); ctx.lineTo(ox, box.y + box.h - 4); ctx.stroke();
    ctx.fillStyle = pal.dim; ctx.font = "italic 12px serif"; ctx.textAlign = "right"; ctx.textBaseline = "bottom";
    ctx.fillText("Re", box.x + box.w - 6, oy - 3); ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText("Im", ox + 5, box.y + 5);
    for (const it of items) {
      const f = C.mul(C.from(it.from || 0), R), t = tip(it), col = it.color || pal.acc;
      if (o.proj) { ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = col; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(X(t), Y(t)); ctx.lineTo(X(t), oy); ctx.stroke(); ctx.restore(); }
      arrowLine(ctx, X(f), Y(f), X(t), Y(t), { color: col, width: it.width || 2.4, dash: it.dash });
      if (it.label) { const a = Math.atan2(Y(t) - Y(f), X(t) - X(f)); const lo = it.labelOffset ?? o.labelOffset ?? 12; richText(ctx, it.label, X(t) + lo * Math.cos(a), Y(t) + lo * Math.sin(a), { color: col, size: 13, align: "center", pal, halo: pal.bg }); }
    }
    ctx.restore();
    return { X, Y, sc, ox, oy, toZ: (px, py) => C.of((px - ox) / sc, (oy - py) / sc) };
  };
  /**
   * s 평면 극–영점 그림. o: {poles, zeros, re:[a,b], im:[c,d], colorP, colorZ, labels}
   * 반환 {X(re), Y(im), ix(px), iy(py), box}
   */
  Ckt.pzPlot = function (ctx, box, o = {}) {
    const pal = getPal(o), dpr = (ctx.getTransform && ctx.getTransform().a) || 1;
    box = box || { x: 40, y: 12, w: ctx.canvas.width / dpr - 52, h: ctx.canvas.height / dpr - 40 };
    const [r0, r1] = o.re || [-4, 1], [i0, i1] = o.im || [-3, 3];
    const X = (v) => box.x + ((v - r0) / (r1 - r0)) * box.w, Y = (v) => box.y + box.h - ((v - i0) / (i1 - i0)) * box.h;
    ctx.save();
    if (o.shade !== false) { ctx.fillStyle = pal.bad; ctx.globalAlpha = 0.07; ctx.fillRect(X(0), box.y, box.x + box.w - X(0), box.h); ctx.globalAlpha = 1; }
    ctx.strokeStyle = pal.grid; ctx.lineWidth = 1; ctx.strokeRect(box.x, box.y, box.w, box.h);
    ctx.strokeStyle = pal.axis; ctx.beginPath();
    if (r0 < 0 && r1 > 0) { ctx.moveTo(X(0), box.y); ctx.lineTo(X(0), box.y + box.h); }
    if (i0 < 0 && i1 > 0) { ctx.moveTo(box.x, Y(0)); ctx.lineTo(box.x + box.w, Y(0)); }
    ctx.stroke();
    ctx.fillStyle = pal.dim; ctx.font = "italic 12px serif"; ctx.textAlign = "right"; ctx.textBaseline = "bottom";
    ctx.fillText("σ", box.x + box.w - 4, Y(Math.max(i0, Math.min(0, i1))) - 3); ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText("jω", X(Math.max(r0, Math.min(0, r1))) + 5, box.y + 4);
    const nice = (span) => { const raw = span / 5, e = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / e; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * e; };
    if (o.ticks !== false) {
      ctx.font = `11px ${pal.mono}`; ctx.fillStyle = pal.dim;
      const sx = nice(r1 - r0), sy = nice(i1 - i0), ff = o.tickFmt || ((v) => String(Number(v.toPrecision(3))).replace("-", "−"));
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      for (let v = Math.ceil(r0 / sx) * sx; v <= r1 + 1e-9 * sx; v += sx) { const x = X(v); ctx.fillText(ff(Math.abs(v) < 1e-9 * sx ? 0 : v), x, box.y + box.h + 4); ctx.strokeStyle = pal.grid; ctx.beginPath(); ctx.moveTo(x, box.y + box.h); ctx.lineTo(x, box.y + box.h - 4); ctx.stroke(); }
      ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (let v = Math.ceil(i0 / sy) * sy; v <= i1 + 1e-9 * sy; v += sy) { const y = Y(v); ctx.fillText(ff(Math.abs(v) < 1e-9 * sy ? 0 : v), box.x - 4, y); }
    }
    ctx.lineWidth = 2.4;
    for (const p of o.poles || []) { const x = X(C.from(p).re), y = Y(C.from(p).im), s = 6; ctx.strokeStyle = o.colorP || pal.acc; ctx.beginPath(); ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s); ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke(); }
    for (const z of o.zeros || []) { ctx.strokeStyle = o.colorZ || pal.acc2; ctx.beginPath(); ctx.arc(X(C.from(z).re), Y(C.from(z).im), 6, 0, TAU); ctx.stroke(); }
    ctx.restore();
    return { X, Y, ix: (px) => r0 + ((px - box.x) / box.w) * (r1 - r0), iy: (py) => i0 + ((box.y + box.h - py) / box.h) * (i1 - i0), box };
  };

  /* ======================================================================
     글자(아래·위첨자) 그리기
     ====================================================================== */
  function runsOf(s) {
    const out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9α-ωΑ-Ω]+|[+\-−])|\^\{([^}]*)\}|\^([A-Za-z0-9+\-−*′]+)/g;
    let last = 0, m;
    s = String(s);
    while ((m = re.exec(s))) {
      if (m.index > last) out.push({ t: s.slice(last, m.index), k: 0 });
      if (m[1] != null || m[2] != null) out.push({ t: m[1] ?? m[2], k: -1 }); else out.push({ t: m[3] ?? m[4], k: 1 });
      last = re.lastIndex;
    }
    if (last < s.length) out.push({ t: s.slice(last), k: 0 });
    return out;
  }
  const isVar = (s) => /^[A-Za-zα-ωΑ-Ω](_\{[^}]*\}|_[A-Za-z0-9α-ω]+)?(\^\{[^}]*\}|\^[A-Za-z0-9+\-−]+)?$/.test(s) || /^[A-Za-zα-ω](\([^)]*\))$/.test(s);
  /** 이름 R1 → R_1, Vin → V_{in} */
  function nameTex(n) { if (/[_^]/.test(n)) return n; const m = /^([A-Za-z])([A-Za-z0-9]+)$/.exec(n); return m ? `${m[1]}_{${m[2]}}` : n; }
  Ckt.nameTex = nameTex;
  function richText(ctx, s, x, y, o = {}) {
    const pal = o.pal || getPal(o), size = o.size || 13, italic = o.italic ?? isVar(s);
    const runs = runsOf(s);
    const fontOf = (k) => `${italic ? "italic " : ""}${o.bold ? "600 " : ""}${k ? Math.round(size * 0.72) : size}px ${italic ? "'Times New Roman', Times, serif" : pal.font}`;
    ctx.save();
    let w = 0;
    for (const r of runs) { ctx.font = fontOf(r.k); r.w = ctx.measureText(r.t).width; w += r.w; }
    const al = o.align || "center";
    let cx = al === "center" ? x - w / 2 : al === "right" ? x - w : x;
    const base = o.baseline || "middle";
    const by = base === "middle" ? y + size * 0.35 : base === "top" ? y + size * 0.85 : base === "bottom" ? y - size * 0.2 : y;
    if (ctx.canvas && ctx.getTransform) { // 화면 밖으로 조금 나간 글은 안으로 민다(조각마다 따로 밀리지 않게 여기서 한 번에)
      const m = ctx.getTransform(), W = ctx.canvas.width / m.a, e = m.e / m.a;
      if (!m.b && !m.c && m.a > 0 && cx + e < W - 2 && cx + e + w > 2) cx = Math.max(3, Math.min(cx + e, W - w - 3)) - e;
    }
    let dy = 0;
    if (ctx.txt && ctx.placeBox && o.halo !== false && s.length > 1) { const m = ctx.getTransform(); if (!m.b && !m.c) { const X = cx + m.e / m.a, Y = by - size * 0.85 + m.f / m.d, d = ctx.placeBox(X, Y, w, size * 0.92); cx += d[0]; dy = d[1]; ctx.txt.push([X + d[0], Y + dy, w, size * 0.92]); } }
    const nf = ctx.noFit; ctx.noFit = true;
    ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
    for (const pass of [0, 1]) {
      let xx = cx;
      for (const r of runs) {
        ctx.font = fontOf(r.k);
        const yy = by + dy + (r.k < 0 ? size * 0.28 : r.k > 0 ? -size * 0.42 : 0);
        if (pass === 0) { if (o.halo !== false) { ctx.lineWidth = 3.5; ctx.lineJoin = "round"; ctx.strokeStyle = o.halo || pal.bg; ctx.strokeText(r.t, xx, yy); } }
        else { ctx.fillStyle = o.color || pal.line; ctx.fillText(r.t, xx, yy); }
        xx += r.w;
      }
    }
    ctx.noFit = nf; ctx.restore();
    return w;
  }
  Ckt.text = richText;

  /* ======================================================================
     회로도: 작은 회로도 언어
     ====================================================================== */
  const NONAME = new Set(["W", "GND", "TXT", "MESH", "ARROW", "BOX", "DOT"]);
  const TWO = new Set(["R", "C", "L", "V", "I", "Z", "S", "D", "E", "G", "F", "H", "A", "VM", "BAT", "LAMP"]);
  const FLAGS = new Set(["on", "off", "flip", "pol", "led", "p", "n", "box", "dot", "nodot", "hide", "iflip", "core", "sine", "cw", "ccw", "head", "zener"]);
  function splitLines(src) {
    const out = []; let cur = "", q = null;
    for (const ch of String(src)) {
      if (q) { cur += ch; if (ch === q) q = null; continue; }
      if (ch === '"') { q = ch; cur += ch; continue; }
      if (ch === "\n" || ch === ";") { out.push(cur); cur = ""; continue; }
      cur += ch;
    }
    out.push(cur);
    return out.map((l) => l.replace(/(^|\s)(#|\/\/).*$/, "").trim()).filter(Boolean);
  }
  function tokenize(line) {
    const out = [], re = /([A-Za-z_][\w.]*)=(?:"([^"]*)"|(\S*))|"([^"]*)"|(\S+)/g;
    let m;
    while ((m = re.exec(line))) { if (m[1]) out.push({ k: m[1], v: m[2] ?? m[3] ?? "" }); else out.push(m[4] ?? m[5]); }
    return out;
  }
  const isPt = (t) => /^-?\d*\.?\d+,-?\d*\.?\d+$/.test(t);
  function parseItem(tok) {
    const type = String(tok[0]).toUpperCase(), p = { type, pts: [], args: [], kv: {}, flags: new Set() };
    for (const t of tok.slice(1)) { if (typeof t === "object") p.kv[t.k] = t.v; else if (isPt(t)) p.pts.push(t.split(",").map(Number)); else p.args.push(t); }
    if (!NONAME.has(type)) p.name = p.args.shift();
    if (type === "K") p.ctrl = [p.args.shift(), p.args.shift()];
    if (TWO.has(type) && p.args.length && !FLAGS.has(p.args[0].toLowerCase())) p.value = p.args.shift();
    if (["TXT", "MESH", "ARROW", "N", "P"].includes(type) && p.args.length && !FLAGS.has(p.args[0].toLowerCase())) p.text = p.args.shift();
    p.args.forEach((a) => p.flags.add(a.toLowerCase()));
    return p;
  }
  function fromObj(o) {
    const type = String(o.t || o.type).toUpperCase(), p = { type, name: o.name, pts: [], kv: {}, flags: new Set(o.flags || []) };
    for (const k of ["a", "b", "c", "at"]) if (o[k]) p.pts.push(o[k]);
    if (o.pts) p.pts.push(...o.pts);
    p.value = o.v ?? o.value; p.text = o.text; if (o.ctrl && type === "K") p.ctrl = o.ctrl;
    for (const k in o) if (!["t", "type", "name", "a", "b", "c", "at", "pts", "v", "value", "text", "flags"].includes(k) || (k === "ctrl" && type !== "K")) p.kv[k] = o[k];
    return p;
  }
  const keyOf = (p) => `${+p[0].toFixed(4)},${+p[1].toFixed(4)}`;
  function UF() { const par = new Map(); const f = (k) => { if (!par.has(k)) par.set(k, k); let r = k; while (par.get(r) !== r) r = par.get(r); let x = k; while (par.get(x) !== r) { const n = par.get(x); par.set(x, r); x = n; } return r; }; return { find: f, union: (a, b) => { const ra = f(a), rb = f(b); if (ra !== rb) par.set(ra, rb); } }; }

  /** 부품의 단자(격자 좌표) */
  function pinsOf(p) {
    const [x, y] = p.pts[0] || [0, 0], t = p.type;
    if (TWO.has(t)) return { a: p.pts[0], b: p.pts[1] };
    if (t === "SPDT") return { c: p.pts[0], a: p.pts[1], b: p.pts[2] };
    if (t === "OA") { const f = p.flags.has("flip"); return { n: [x - 1, y + (f ? 0.5 : -0.5)], p: [x - 1, y + (f ? -0.5 : 0.5)], o: [x + 1, y] }; }
    if (t === "XF") { const h = +(p.kv.h || 1); return { p1: [x - 1, y - h], n1: [x - 1, y + h], p2: [x + 1, y - h], n2: [x + 1, y + h] }; }
    if (t === "M") { const pm = p.flags.has("p"), fl = p.flags.has("flip") ? -1 : 1; return { g: [x - fl, y], d: [x, y + (pm ? 1 : -1)], s: [x, y + (pm ? -1 : 1)] }; }
    return {};
  }

  function Schematic(spec, o = {}) {
    this.o = o; this.parts = []; this.by = {}; this.phase = {}; this._iref = 0;
    const items = typeof spec === "string" ? splitLines(spec).map((l) => parseItem(tokenize(l))) : (spec || []).map((it) => (Array.isArray(it) ? parseItem(it) : fromObj(it)));
    for (const p of items) {
      if (p.value != null && typeof p.value === "string" && TWO.has(p.type) && !["Z", "E", "G", "F", "H"].includes(p.type)) p.num = Ckt.parseVal(p.value);
      this.parts.push(p); if (p.name) this.by[p.name] = p;
    }
    for (const k of this.parts) if (k.type === "K") {
      const a = this.by[k.ctrl[0]], b = this.by[k.ctrl[1]];
      if (!a || !b || a.pts.length < 2 || b.pts.length < 2) continue;
      const mid = (q) => [(q.pts[0][0] + q.pts[1][0]) / 2, (q.pts[0][1] + q.pts[1][1]) / 2], ma = mid(a), mb = mid(b);
      const dx = mb[0] - ma[0], dy = mb[1] - ma[1];
      if (Math.abs(dx) >= Math.abs(dy)) { if (a.kv.lp == null) a.kv.lp = dx > 0 ? "l" : "r"; if (b.kv.lp == null) b.kv.lp = dx > 0 ? "r" : "l"; }
      else { if (a.kv.lp == null) a.kv.lp = dy > 0 ? "t" : "b"; if (b.kv.lp == null) b.kv.lp = dy > 0 ? "b" : "t"; }
    }
    this._build();
  }
  Ckt.Schematic = Schematic;
  /**
   * 회로도 만들기. spec은 한 줄에 부품 하나(또는 ;로 구분)인 문자열:
   *   R R1 0,0 3,0 4k            저항(이름, 두 점, 값) — 점은 격자 좌표 x,y (y는 아래로)
   *   C C1 3,0 3,2 1u ic=0       L L1 … 1m      Z Z1 … 3+4j
   *   V Vs 0,2 0,0 12            첫 점이 + 단자.  BAT B1 …(배터리 그림)
   *   V Vs 0,2 0,0 ac=10@30 f=60     V v1 … sin=0,5,1k    V v2 … step=0,5,0    V v3 … pulse=0,5,0,0,0,1m,2m
   *   I Is 0,2 0,0 2m            화살표가 둘째 점을 향함(소자 안에서 a→b)
   *   E E1 4,0 4,2 2 ctrl=R2     VCVS(제어 = 소자 R2 양단 또는 ctrl=a,b 마디 이름)  G: VCCS
   *   F F1 … 3 ctrl=Vx           CCCS(제어 = 소자 전류)  H: CCVS     label="2v_x"로 표시 글자
   *   OA U1 2,1 [flip]           연산 증폭기: −입력 (x−1,y−0.5), +입력 (x−1,y+0.5), 출력 (x+1,y). flip이면 + 위
   *   XF T1 2,1 n=2              이상 변압기: p1(x−1,y−1) n1(x−1,y+1) p2(x+1,y−1) n2(x+1,y+1)
   *   K K1 L1 L2 k=0.9 [dot2=b]  결합 인덕터
   *   S S1 1,0 2,0 off at=0      스위치(on/off = t<0 상태, at = 바뀌는 시각)
   *   SPDT S2 2,1 1.5,0 2.5,0 pos=a at=0   공통·a·b 접점
   *   D D1 a b [led]   M M1 2,1 [p]   A Am 0,0 1,0 (전류계)   VM Vm 3,0 3,2 (전압계)   LAMP La …
   *   W 0,0 0,2 3,2              도선(꺾은선). 다른 단자·끝점이 도선 위에 놓이면 연결된다. 교차만 하면 연결되지 않는다.
   *   GND 0,2    N a 3,0 ["표시"] pos=tr    P a 4,0 "a"(단자 원)    TXT 1,1 "글"    MESH 1.5,1 "i_1"    ARROW 0,0 1,0 "i" [head]
   * 부품 공통 키: label="…"(_ 아래첨자, ^ 위첨자) show=name|value|both|none lp=t|b|l|r  v="v_1"(+−표시) i="i_1"(전류 화살표) [iflip] color=acc|acc2|dim
   * 회로가 자동으로 만들어져 S.circuit 으로 풀린다(S.dc(), S.ac(f), S.tran(tstop, o)).
   */
  Ckt.schematic = (spec, o) => new Schematic(spec, o);

  Schematic.prototype._build = function () {
    const uf = UF(), parts = this.parts;
    const segs = [];
    for (const p of parts) if (p.type === "W") for (let i = 0; i + 1 < p.pts.length; i++) segs.push({ p: p.pts[i], q: p.pts[i + 1], part: p });
    const special = [];
    for (const p of parts) {
      const pins = pinsOf(p);
      for (const k in pins) if (pins[k]) special.push(pins[k]);
      if (["GND", "N", "P", "DOT"].includes(p.type) && p.pts[0]) special.push(p.pts[0]);
    }
    for (const s of segs) special.push(s.p, s.q);
    for (const s of segs) {
      s.splits = [];
      const [x1, y1] = s.p, [x2, y2] = s.q, L2 = (x2 - x1) ** 2 + (y2 - y1) ** 2;
      if (L2 === 0) continue;
      for (const pt of special) {
        const t = ((pt[0] - x1) * (x2 - x1) + (pt[1] - y1) * (y2 - y1)) / L2;
        if (t <= 1e-6 || t >= 1 - 1e-6) continue;
        const cx = x1 + t * (x2 - x1), cy = y1 + t * (y2 - y1);
        if (Math.hypot(cx - pt[0], cy - pt[1]) < 1e-4) s.splits.push([t, pt]);
      }
      uf.union(keyOf(s.p), keyOf(s.q));
      for (const [, pt] of s.splits) uf.union(keyOf(pt), keyOf(s.p));
    }
    // 마디 이름
    const gname = new Map();
    for (const p of parts) if (p.type === "GND") gname.set(uf.find(keyOf(p.pts[0])), "0");
    const alias = {};
    for (const p of parts) if ((p.type === "N" || p.type === "P") && p.pts[0]) { const r = uf.find(keyOf(p.pts[0])); if (!gname.has(r)) gname.set(r, p.name); else if (gname.get(r) !== p.name) alias[p.name] = gname.get(r); }
    let auto = 0;
    this.nodeAt = (pt) => { const r = uf.find(keyOf(pt)); if (!gname.has(r)) gname.set(r, "_n" + ++auto); return gname.get(r); };
    // 도선 조각(분할)
    this.wsegs = [];
    for (const s of segs) {
      const pts = [[0, s.p], ...s.splits.sort((a, b) => a[0] - b[0]), [1, s.q]].map((x) => x[1]);
      for (let i = 0; i + 1 < pts.length; i++) if (keyOf(pts[i]) !== keyOf(pts[i + 1])) this.wsegs.push({ p: pts[i], q: pts[i + 1], node: this.nodeAt(pts[i]), id: "w" + this.wsegs.length });
    }
    // 연결 수(접합점 점)
    const cnt = new Map(), inc = (pt) => cnt.set(keyOf(pt), (cnt.get(keyOf(pt)) || 0) + 1);
    for (const w of this.wsegs) { inc(w.p); inc(w.q); }
    for (const p of parts) { const pins = pinsOf(p); for (const k in pins) if (pins[k]) inc(pins[k]); }
    this.junctions = [];
    const seen = new Set();
    for (const [k, c] of cnt) if (c >= 3 && !seen.has(k)) { seen.add(k); this.junctions.push(k.split(",").map(Number)); }
    for (const p of parts) if (p.type === "DOT") this.junctions.push(p.pts[0]);
    // 회로 만들기
    const L = [], nd = (pt) => this.nodeAt(pt);
    const src = (p) => {
      const kv = p.kv, s = {};
      if (p.value != null) s.dc = Ckt.parseVal(p.value);
      if (kv.dc != null) s.dc = Ckt.parseVal(kv.dc);
      if (kv.ac != null) { const [m, ph] = String(kv.ac).split("@"); s.ac = Ckt.parseVal(m); s.ph = ph != null ? parseFloat(ph) : 0; }
      if (kv.ph != null) s.ph = parseFloat(kv.ph);
      if (kv.f != null) s.f = Ckt.parseVal(kv.f);
      for (const w of ["sin", "cos", "step", "pulse"]) if (kv[w] != null) s[w] = Array.isArray(kv[w]) ? kv[w] : String(kv[w]).split(",");
      if (kv.pwl != null) s.pwl = Array.isArray(kv.pwl) ? kv.pwl : String(kv.pwl).split(",").map((q) => q.split(":"));
      if (kv.fn) s.fn = kv.fn;
      const keys = Object.keys(s);
      return keys.length === 1 && keys[0] === "dc" ? s.dc : keys.length ? s : 0;
    };
    const ctrlN = (p) => {
      const c = String(p.kv.ctrl || "");
      if (c.includes(",")) return c.split(",").map((x) => x.trim());
      const q = this.by[c];
      if (!q) throw new Error("Ckt: 제어 대상 없음 " + c);
      const pins = pinsOf(q);
      return [nd(pins.a), nd(pins.b)];
    };
    for (const p of parts) {
      const pins = pinsOf(p), kv = p.kv;
      try {
        switch (p.type) {
          case "R": case "LAMP": L.push(["R", p.name, nd(pins.a), nd(pins.b), p.value ?? 1e3]); break;
          case "C": L.push(["C", p.name, nd(pins.a), nd(pins.b), p.value ?? 1e-6, { ic: kv.ic != null ? Ckt.parseVal(kv.ic) : undefined }]); break;
          case "L": L.push(["L", p.name, nd(pins.a), nd(pins.b), p.value ?? 1e-3, { ic: kv.ic != null ? Ckt.parseVal(kv.ic) : undefined }]); break;
          case "Z": L.push(["Z", p.name, nd(pins.a), nd(pins.b), p.value ?? "1"]); break;
          case "V": case "BAT": p.src = src(p); L.push(["V", p.name, nd(pins.a), nd(pins.b), p.src]); break;
          case "I": p.src = src(p); L.push(["I", p.name, nd(pins.a), nd(pins.b), p.src]); break;
          case "A": L.push(["W", p.name, nd(pins.a), nd(pins.b)]); break;
          case "VM": nd(pins.a); nd(pins.b); break;
          case "S": L.push(["S", p.name, nd(pins.a), nd(pins.b), { on: p.flags.has("on"), at: kv.at != null ? String(kv.at).split(",").map(Ckt.parseVal) : [], ron: kv.ron, roff: kv.roff }]); break;
          case "SPDT": { const at = kv.at != null ? String(kv.at).split(",").map(Ckt.parseVal) : [], pa = (kv.pos || "a") === "a"; L.push(["S", p.name + ".a", nd(pins.c), nd(pins.a), { on: pa, at }]); L.push(["S", p.name + ".b", nd(pins.c), nd(pins.b), { on: !pa, at }]); break; }
          case "D": L.push(["D", p.name, nd(pins.a), nd(pins.b), { Is: kv.Is != null ? Ckt.parseVal(kv.Is) : undefined, n: kv.n != null ? +kv.n : undefined }]); break;
          case "E": case "G": { const [c, d] = ctrlN(p); L.push([p.type, p.name, nd(pins.a), nd(pins.b), c, d, Ckt.parseVal(p.value ?? 1)]); break; }
          case "F": case "H": L.push([p.type, p.name, nd(pins.a), nd(pins.b), String(kv.ctrl), Ckt.parseVal(p.value ?? 1)]); break;
          case "OA": { const O = {}; for (const k of ["A", "Ro", "Rin"]) if (kv[k] != null) O[k] = Ckt.parseVal(kv[k]); if (kv.vsat != null) { const v = String(kv.vsat).split(",").map(Number); O.vsat = v.length > 1 ? v : v[0]; } L.push(["OA", p.name, nd(pins.p), nd(pins.n), nd(pins.o), O]); break; }
          case "XF": { const opp = kv.dot2 === "b" || p.flags.has("opp"); L.push(["T", p.name, nd(pins.p1), nd(pins.n1), opp ? nd(pins.n2) : nd(pins.p2), opp ? nd(pins.p2) : nd(pins.n2), Ckt.parseVal(kv.n ?? 1)]); break; }
          case "K": L.push(["K", p.name, p.ctrl[0], p.ctrl[1], Ckt.parseVal(kv.k ?? 1) * (kv.dot2 === "b" ? -1 : 1)]); break;
          case "M": L.push(["M", p.name, nd(pins.d), nd(pins.g), nd(pins.s), { type: p.flags.has("p") ? "p" : "n", k: kv.k != null ? Ckt.parseVal(kv.k) : undefined, vt: kv.vt != null ? +kv.vt : undefined, lambda: kv.lambda != null ? +kv.lambda : undefined }]); break;
          default: break;
        }
      } catch (e) { console.warn("Ckt.schematic:", e.message); }
    }
    for (const p of parts) if (p.type === "GND") nd(p.pts[0]);
    for (const e of L) if (["R", "C", "L", "Z", "V", "I", "W", "D"].includes(e[0]) && e[2] === e[3]) console.warn(`Ckt.schematic: ${e[1]}의 두 단자가 같은 마디(${e[2]})에 있습니다 — 도선 위에 놓였는지 확인하세요`);
    if (!parts.some((p) => p.type === "GND") && L.length) console.warn("Ckt.schematic: GND가 없습니다 — 기준 마디를 정하세요");
    this.circuit = Ckt.circuit(L);
    this.circuit.alias = alias;
  };
  Schematic.prototype.dc = function (o) { return this.circuit.dc(o); };
  Schematic.prototype.ac = function (f, o) { return this.circuit.ac(f, o); };
  Schematic.prototype.tran = function (t, o) { return this.circuit.tran(t, o); };
  Schematic.prototype.init = function (t) { return this.circuit.init(t); };
  /** 값 바꾸기(회로와 표시 글자 모두). 스위치: true/false, SPDT: 'a'|'b' */
  Schematic.prototype.set = function (name, v) {
    const p = this.by[name];
    if (!p) throw new Error("Ckt: 부품 없음 " + name);
    if (p.type === "SPDT") { const a = v === "a" || v === true; p.kv.pos = a ? "a" : "b"; this.circuit.set(name + ".a", a); this.circuit.set(name + ".b", !a); return this; }
    if (p.type === "S") { if (typeof v === "boolean") { p.flags.delete(v ? "off" : "on"); p.flags.add(v ? "on" : "off"); } this.circuit.set(name, v); return this; }
    if (p.type === "V" || p.type === "I" || p.type === "BAT") { p.src = v; if (typeof v !== "object") { p.value = v; p.num = Ckt.parseVal(v); } this.circuit.set(name, v); return this; }
    if (p.type === "K") { p.kv.k = v; this.circuit.set(name, Ckt.parseVal(v) * (p.kv.dot2 === "b" ? -1 : 1)); return this; }
    if (p.type === "XF") { p.kv.n = v; this.circuit.set(name, Ckt.parseVal(v)); return this; }
    if ((p.type === "OA" || p.type === "D" || p.type === "M") && v && typeof v === "object") { this.circuit.set(name, v); return this; }
    p.value = v; p.num = Ckt.parseVal(v);
    this.circuit.set(name, v);
    return this;
  };
  Schematic.prototype.get = function (name) {
    const p = this.by[name]; if (!p) return undefined;
    if (p.type === "SPDT") return p.kv.pos || "a";
    if (p.type === "S") return this.circuit.get(name);
    if (p.type === "K") return Ckt.parseVal(p.kv.k ?? 1);
    if (p.type === "XF") return Ckt.parseVal(p.kv.n ?? 1);
    if (p.type === "V" || p.type === "I" || p.type === "BAT") return p.src;
    return p.num ?? Ckt.parseVal(p.value);
  };
  Schematic.prototype.toggle = function (name) {
    const p = this.by[name];
    if (p.type === "SPDT") return this.set(name, (p.kv.pos || "a") === "a" ? "b" : "a");
    return this.set(name, !this.circuit.get(name));
  };
  /** 격자 경계 [x0,y0,x1,y1] (여백 m 포함) */
  Schematic.prototype.bounds = function (m = 0.6) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    const acc = (x, y) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); };
    for (const p of this.parts) {
      if (p.type === "BOX") { p.pts.forEach(([x, y]) => acc(x, y)); continue; }
      p.pts.forEach(([x, y]) => acc(x, y));
      const [x, y] = p.pts[0] || [0, 0];
      if (p.type === "OA") { acc(x - 1, y - 0.9); acc(x + 1, y + 0.9); }
      if (p.type === "XF") { const h = +(p.kv.h || 1); acc(x - 1, y - h - 0.3); acc(x + 1, y + h); }
      if (p.type === "M") { const fl = p.flags.has("flip") ? -1 : 1; acc(x - fl, y - 1); acc(x + 0.35 * fl, y + 1); }
      if (p.type === "GND") acc(x, y + 0.45);
    }
    if (!isFinite(x0)) return [0, 0, 1, 1];
    return [x0 - m, y0 - m, x1 + m, y1 + m];
  };
  /** 글자까지 포함한 실제 그림 경계(격자 단위). 한 번 가상으로 그려서 잰다. */
  Schematic.prototype.tightBounds = function (o = {}) {
    const u = o.unit || 64, [x0, y0, x1, y1] = this.bounds(0.6), w = (x1 - x0) * u, h = (y1 - y0) * u;
    const ctx = new SvgCtx(w, h), L = this.layout(w, h, { maxUnit: u, pad: 0, margin: 0.6 });
    const ph = this.phase; this.phase = {};
    Ckt.draw(ctx, this, L, Object.assign({}, o, { pal: SVG_PAL, flow: false }));
    this.phase = ph;
    const e = ctx.e, m = (o.pad ?? 6) / u;
    if (!isFinite(e[0])) return this.bounds(0.6);
    return [L.ix(e[0]) - m, L.iy(e[1]) - m, L.ix(e[2]) + m, L.iy(e[3]) + m];
  };
  /** 화면 배치: {u, X(x), Y(y), ix(px), iy(py)} */
  Schematic.prototype.layout = function (w, h, o = {}) {
    const [x0, y0, x1, y1] = o.bounds || this.bounds(o.margin ?? 0.6);
    const pad = o.pad ?? 8, bw = Math.max(x1 - x0, 0.5), bh = Math.max(y1 - y0, 0.5);
    let u = Math.min((w - 2 * pad) / bw, (h - 2 * pad) / bh);
    u = Math.max(10, Math.min(u, o.maxUnit || 80));
    const ox = (w - bw * u) / 2 - x0 * u, oy = (h - bh * u) / 2 - y0 * u;
    return { u, w, h, X: (x) => ox + x * u, Y: (y) => oy + y * u, P: (p) => [ox + p[0] * u, oy + p[1] * u], ix: (px) => (px - ox) / u, iy: (py) => (py - oy) / u };
  };

  /* ---------------------------------------------------- 해의 순간값 접근 */
  function instant(sol, theta) {
    if (!sol) return null;
    if (sol.mode === "s") {
      const c = Math.cos(theta || 0), s = Math.sin(theta || 0), re = (z) => (z && isFinite(z.re) ? z.re * c - z.im * s : NaN);
      return { v: (n) => re(sol.v(n)), i: (n) => re(sol.i(n)), amp: (n) => C.abs(sol.i(n)), ac: true, raw: sol };
    }
    return { v: (n) => sol.v(n), i: (n) => sol.i(n), amp: (n) => Math.abs(sol.i(n)), ac: false, raw: sol };
  }
  /** 부품 단자로 들어가는 전류(마디 → 부품) */
  Schematic.prototype._pinCur = function (p, I) {
    const pins = pinsOf(p), out = [], c = this.circuit, has = (n) => !!c.by[n];
    const i = (n) => { const v = has(n) ? I.i(n) : 0; return isFinite(v) ? v : 0; };
    if (TWO.has(p.type)) { if (p.type === "VM") return out; const x = i(p.name); out.push([pins.a, x], [pins.b, -x]); }
    else if (p.type === "SPDT") { const a = i(p.name + ".a"), b = i(p.name + ".b"); out.push([pins.c, a + b], [pins.a, -a], [pins.b, -b]); }
    else if (p.type === "OA") {
      out.push([pins.o, -i(p.name)]);
      const O = c.by[p.name] ? c.by[p.name].opts : {};
      if (O.Rin > 0) { const r = (I.v(c.by[p.name].nodes[0]) - I.v(c.by[p.name].nodes[1])) / O.Rin; out.push([pins.p, r], [pins.n, -r]); }
    } else if (p.type === "XF") {
      const e = c.by[p.name]; if (!e) return out;
      const i1 = i(p.name), opp = p.kv.dot2 === "b" || p.flags.has("opp"), i2 = -i1 / e.value;
      out.push([pins.p1, i1], [pins.n1, -i1], [opp ? pins.n2 : pins.p2, i2], [opp ? pins.p2 : pins.n2, -i2]);
    } else if (p.type === "M") { const x = i(p.name); out.push([pins.d, x], [pins.s, -x]); }
    return out;
  };
  /** 도선 조각별 전류(트리 흐름) */
  Schematic.prototype._wireFlows = function (I) {
    const inj = new Map(), add = (pt, v) => inj.set(keyOf(pt), (inj.get(keyOf(pt)) || 0) + v);
    for (const p of this.parts) for (const [pt, v] of this._pinCur(p, I)) add(pt, -v);
    const adj = new Map(), gnd = new Set(this.parts.filter((p) => p.type === "GND").map((p) => keyOf(p.pts[0])));
    for (const w of this.wsegs) { const a = keyOf(w.p), b = keyOf(w.q); if (!adj.has(a)) adj.set(a, []); if (!adj.has(b)) adj.set(b, []); adj.get(a).push([b, w, 1]); adj.get(b).push([a, w, -1]); }
    const flow = new Map(), vis = new Set();
    const roots = [...adj.keys()].sort((a, b) => (gnd.has(b) ? 1 : 0) - (gnd.has(a) ? 1 : 0));
    for (const r of roots) {
      if (vis.has(r)) continue;
      const order = [], parent = new Map(), stack = [r]; vis.add(r);
      while (stack.length) { const v = stack.pop(); order.push(v); for (const [u, w, dir] of adj.get(v)) if (!vis.has(u)) { vis.add(u); parent.set(u, [v, w, dir]); stack.push(u); } }
      const sub = new Map();
      for (let k = order.length - 1; k >= 0; k--) {
        const v = order[k], s = (sub.get(v) || 0) + (inj.get(v) || 0);
        sub.set(v, s);
        const pr = parent.get(v);
        if (pr) { const [u, w, dir] = pr; sub.set(u, (sub.get(u) || 0) + s); flow.set(w.id, dir === 1 ? -s : s); }
      }
    }
    return flow;
  };

  /* ---------------------------------------------------- 그리기 */
  function vColor(v, vmax, pal) {
    if (!isFinite(v) || vmax <= 0) return pal.line;
    const t = Math.max(-1, Math.min(1, v / vmax));
    return mix(pal.line, t >= 0 ? pal.acc : pal.acc2, Math.abs(t) * 0.9);
  }
  function parseColor(c) {
    c = String(c).trim();
    let m = /^#([0-9a-f]{3})$/i.exec(c);
    if (m) return m[1].split("").map((h) => parseInt(h + h, 16));
    m = /^#([0-9a-f]{6})/i.exec(c);
    if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
    m = /rgba?\(([^)]+)\)/.exec(c);
    if (m) return m[1].split(",").slice(0, 3).map((x) => parseFloat(x));
    return null;
  }
  function mix(a, b, t) {
    const A = parseColor(a), B = parseColor(b);
    if (!A || !B) return t > 0.5 ? b : a;
    return `rgb(${A.map((x, i) => Math.round(x + (B[i] - x) * t)).join(",")})`;
  }
  Ckt.mix = mix;
  const LW = 1.8;
  function valueLabel(p) {
    const k = p.kv;
    if (k.label != null) return k.label;
    const v = p.value;
    switch (p.type) {
      case "R": case "LAMP": return v != null ? Ckt.fmt(p.num, "Ω") : "";
      case "C": return v != null ? Ckt.fmt(p.num, "F") : "";
      case "L": return v != null ? Ckt.fmt(p.num, "H") : "";
      case "Z": return v != null ? C.str(Ckt.parseCx(v), 3).replace(/ /g, "") + " Ω" : "";
      case "V": case "BAT": case "I": {
        const u = p.type === "I" ? "A" : "V", s = p.src;
        if (s == null) return "";
        if (typeof s === "number" || typeof s === "string") return Ckt.fmt(Ckt.parseVal(s), u);
        if (s.ac != null && s.dc == null) return `${Ckt.fmt(Ckt.parseVal(s.ac), u)}∠${(s.ph ?? 0)}°`;
        if (s.dc != null) return Ckt.fmt(s.dc, u);
        return "";
      }
      case "E": return v != null ? `${v}v` : "";
      case "G": return v != null ? `${v}v` : "";
      case "F": return v != null ? `${v}i` : "";
      case "H": return v != null ? `${v}i` : "";
      default: return "";
    }
  }
  function labelsOf(p) {
    const show = p.kv.show || (p.flags.has("hide") ? "none" : null);
    const nm = p.name ? nameTex(p.name) : "", vl = valueLabel(p);
    if (show === "none") return [];
    if (show === "name") return [nm];
    if (show === "value") return vl ? [vl] : [];
    if (show === "both") return vl ? [nm, vl] : [nm];
    if (p.kv.label != null) return [p.kv.label];
    if (["E", "G", "F", "H", "A", "VM", "D", "M", "OA", "XF", "S", "SPDT"].includes(p.type)) return vl && !["A", "VM", "D", "M", "OA", "XF", "S", "SPDT"].includes(p.type) ? [vl] : [];
    return vl ? [vl] : [nm];
  }
  const SIDE = { t: [0, -1], b: [0, 1], l: [-1, 0], r: [1, 0] };
  function drawTwo(ctx, p, L, pal, o, I, col) {
    const pins = pinsOf(p), [ax, ay] = L.P(pins.a), [bx, by] = L.P(pins.b);
    const len = Math.hypot(bx - ax, by - ay); if (len < 1) return;
    const ang = Math.atan2(by - ay, bx - ax), ex = (bx - ax) / len, ey = (by - ay) / len;
    const s = Math.max(26, Math.min(L.u, 72)), t = p.type;
    let hb, hw;
    switch (t) {
      case "R": hb = p.flags.has("box") ? 0.36 * s : 0.4 * s; hw = 0.13 * s; break;
      case "L": hb = 0.4 * s; hw = 0.12 * s; break;
      case "C": hb = 0.08 * s; hw = 0.28 * s; break;
      case "BAT": hb = 0.1 * s; hw = 0.3 * s; break;
      case "S": hb = 0.34 * s; hw = 0.22 * s; break;
      case "D": hb = 0.17 * s; hw = 0.18 * s; break;
      case "Z": hb = 0.38 * s; hw = 0.14 * s; break;
      default: hb = 0.3 * s; hw = 0.3 * s;
    }
    const k = Math.min(1, (0.45 * len) / hb); hb *= k; hw *= k;
    const c = len / 2;
    const Wp = (lx, ly) => [ax + ex * lx - ey * ly, ay + ey * lx + ex * ly];
    const vmax = o._vmax;
    const leadCol = (pt) => (o.colorV && I ? vColor(I.v(this_node(pt)), vmax, pal) : pal.line);
    const this_node = (pt) => o._S.nodeAt(pt);
    // 리드
    ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = LW;
    ctx.strokeStyle = leadCol(pins.a); ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(...Wp(c - hb, 0)); ctx.stroke();
    ctx.strokeStyle = leadCol(pins.b); ctx.beginPath(); ctx.moveTo(...Wp(c + hb, 0)); ctx.lineTo(bx, by); ctx.stroke();
    ctx.save(); ctx.translate(ax, ay); ctx.rotate(ang);
    ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = LW;
    const circ = (r) => { ctx.beginPath(); ctx.arc(c, 0, r, 0, TAU); ctx.fillStyle = pal.bg; ctx.fill(); ctx.stroke(); ctx.fillStyle = col; };
    const diamond = (r) => { ctx.beginPath(); ctx.moveTo(c - r, 0); ctx.lineTo(c, -r); ctx.lineTo(c + r, 0); ctx.lineTo(c, r); ctx.closePath(); ctx.fillStyle = pal.bg; ctx.fill(); ctx.stroke(); ctx.fillStyle = col; };
    const inArrow = (r) => { ctx.beginPath(); ctx.moveTo(c - 0.55 * r, 0); ctx.lineTo(c + 0.25 * r, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(c + 0.6 * r, 0); ctx.lineTo(c + 0.15 * r, -0.28 * r); ctx.lineTo(c + 0.15 * r, 0.28 * r); ctx.closePath(); ctx.fill(); };
    let signs = null;
    switch (t) {
      case "R":
        if (p.flags.has("box")) { ctx.beginPath(); ctx.rect(c - hb, -hw, 2 * hb, 2 * hw); ctx.fillStyle = pal.bg; ctx.fill(); ctx.stroke(); }
        else { ctx.beginPath(); ctx.moveTo(c - hb, 0); for (let i = 1; i < 12; i++) ctx.lineTo(c - hb + (i * 2 * hb) / 12, i % 2 ? -hw : hw); ctx.lineTo(c + hb, 0); ctx.stroke(); }
        break;
      case "Z": ctx.beginPath(); ctx.rect(c - hb, -hw, 2 * hb, 2 * hw); ctx.fillStyle = pal.bg; ctx.fill(); ctx.stroke(); break;
      case "LAMP": {
        const r = hw;
        if (I) { const pw = Math.abs(I.v(this_node(pins.a)) - I.v(this_node(pins.b))) * Math.abs(I.i(p.name)); const g = Math.min(1, pw / (o.lampP || 1)); ctx.save(); ctx.globalAlpha = 0.85 * g; ctx.fillStyle = pal.warn; ctx.beginPath(); ctx.arc(c, 0, r * (1 + 0.6 * g), 0, TAU); ctx.fill(); ctx.restore(); }
        ctx.beginPath(); ctx.arc(c, 0, r, 0, TAU); ctx.stroke(); const q = r * 0.7; ctx.beginPath(); ctx.moveTo(c - q, -q); ctx.lineTo(c + q, q); ctx.moveTo(c + q, -q); ctx.lineTo(c - q, q); ctx.stroke(); break;
      }
      case "L": { const n = 4, r = hb / n; ctx.beginPath(); for (let i = 0; i < n; i++) ctx.arc(c - hb + r * (2 * i + 1), 0, r, PI, 0, false); ctx.stroke(); break; }
      case "C": {
        ctx.lineWidth = LW + 0.6;
        ctx.beginPath(); ctx.moveTo(c - hb, -hw); ctx.lineTo(c - hb, hw); ctx.stroke();
        if (p.flags.has("pol")) { ctx.beginPath(); ctx.arc(c + hb + hw * 1.6, 0, hw * 1.75, PI - 0.6, PI + 0.6); ctx.stroke(); }
        else { ctx.beginPath(); ctx.moveTo(c + hb, -hw); ctx.lineTo(c + hb, hw); ctx.stroke(); }
        if (p.flags.has("pol")) signs = [[c - hb - 0.18 * s, -hw * 0.8, "+"]];
        break;
      }
      case "BAT": {
        ctx.lineWidth = LW; ctx.beginPath(); ctx.moveTo(c - hb, -hw); ctx.lineTo(c - hb, hw); ctx.stroke();
        ctx.lineWidth = LW + 2.2; ctx.beginPath(); ctx.moveTo(c + hb, -hw * 0.5); ctx.lineTo(c + hb, hw * 0.5); ctx.stroke();
        signs = [[c - hb - 0.16 * s, -hw * 0.75, "+"]];
        break;
      }
      case "V": {
        const r = hw; circ(r);
        const s0 = p.src, acLike = p.flags.has("sine") || (s0 && typeof s0 === "object" && (s0.sin || s0.cos || (s0.ac != null && s0.dc == null)));
        if (acLike) { p._sine = Wp(c, 0); p._sr = r; signs = [[c - r - 0.12 * s, -r * 0.75, "+"], [c + r + 0.12 * s, -r * 0.75, "−"]]; }
        else signs = [[c - 0.5 * r, 0, "+"], [c + 0.5 * r, 0, "−"]];
        break;
      }
      case "I": circ(hw); inArrow(hw); break;
      case "E": case "H": diamond(hw); signs = [[c - 0.5 * hw, 0, "+"], [c + 0.5 * hw, 0, "−"]]; break;
      case "G": case "F": diamond(hw); inArrow(hw); break;
      case "A": case "VM": circ(hw * 0.95); p._meter = Wp(c, 0); break;
      case "D": {
        const r = hw; ctx.beginPath(); ctx.moveTo(c - hb, -r); ctx.lineTo(c + hb, 0); ctx.lineTo(c - hb, r); ctx.closePath(); ctx.fill();
        ctx.lineWidth = LW + 0.4; ctx.beginPath(); ctx.moveTo(c + hb, -r); ctx.lineTo(c + hb, r); ctx.stroke();
        if (p.flags.has("zener")) { ctx.beginPath(); ctx.moveTo(c + hb, -r); ctx.lineTo(c + hb - 0.3 * r, -r - 0.3 * r); ctx.moveTo(c + hb, r); ctx.lineTo(c + hb + 0.3 * r, r + 0.3 * r); ctx.stroke(); }
        if (p.flags.has("led")) { ctx.lineWidth = 1.4; for (const dx of [-0.2, 0.25]) { const x0 = c + dx * s, y0 = -r - 2; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + 0.18 * s, y0 - 0.18 * s); ctx.stroke(); arrowHead(ctx, x0, y0, x0 + 0.2 * s, y0 - 0.2 * s, 5, col); } }
        break;
      }
      case "S": {
        const x0 = c - hb, x1 = c + hb, rr = 2.6;
        const on = swOn(o._S.circuit.by[p.name] || { on: p.flags.has("on"), at: [] }, o.t);
        ctx.beginPath(); ctx.arc(x0, 0, rr, 0, TAU); ctx.arc(x1, 0, rr, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.moveTo(x0, 0);
        const L2 = 2 * hb, ang2 = on ? 0 : -0.5;
        ctx.lineTo(x0 + L2 * Math.cos(ang2), L2 * Math.sin(ang2)); ctx.stroke();
        if (p.kv.at != null && p.kv.tl !== "") { p._tlab = Wp(c, -hw - 0.24 * s); p._arcSwitch = { x0, L2, on }; }
        break;
      }
      default: break;
    }
    // 스위치 움직임 화살표
    if (t === "S" && p._arcSwitch) {
      const { x0, L2, on } = p._arcSwitch, rr = L2 * 0.78, a0 = on ? 0 : -0.5, a1 = on ? -0.5 : 0;
      ctx.lineWidth = 1.2; ctx.strokeStyle = pal.dim; ctx.beginPath(); ctx.arc(x0, 0, rr, Math.min(a0, a1) - 0.05, Math.max(a0, a1) + 0.05); ctx.stroke();
      const ae = on ? a1 - 0.05 : a1 + 0.05, aPrev = on ? ae + 0.2 : ae - 0.2;
      arrowHead(ctx, x0 + rr * Math.cos(aPrev), rr * Math.sin(aPrev), x0 + rr * Math.cos(ae), rr * Math.sin(ae), 6, pal.dim);
      p._arcSwitch = null;
    }
    ctx.restore();
    // 부호(+, −)는 화면 방향으로
    if (signs) for (const [lx, ly, ch] of signs) { const [x, y] = Wp(lx, ly); sign(ctx, x, y, ch, Math.max(3.5, 0.075 * s), col); }
    if (p._sine) { const [x, y] = p._sine, r = p._sr; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const u = -0.55 + (1.1 * i) / 24; const px = x + u * r, py = y - 0.32 * r * Math.sin((u / 0.55) * PI); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); p._sine = null; }
    if (p._meter) { const [x, y] = p._meter; ctx.save(); ctx.fillStyle = col; ctx.font = `700 ${Math.round(Math.max(11, 0.26 * s))}px ${pal.font}`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(t === "A" ? "A" : "V", x, y + 1); ctx.restore(); p._meter = null; }
    // 글자
    const horiz = Math.abs(ex) >= Math.abs(ey);
    const ls = p.kv.lp || (horiz ? "t" : "r"), [nx, ny] = SIDE[ls] || SIDE.t;
    const M = Wp(c, 0);
    const span = Math.abs(nx) ? hw * Math.abs(ey) + hb * Math.abs(ex) : hw * Math.abs(ex) + hb * Math.abs(ey);
    const dd = span + 7;
    const labs = labelsOf(p);
    const lcol = p.kv.color ? (pal[p.kv.color] || p.kv.color) : pal.line;
    if (labs.length) {
      const lh = 15, tot = lh * labs.length;
      labs.forEach((lab, i) => {
        let x = M[0] + nx * dd, y = M[1] + ny * dd, al = "center";
        if (nx > 0) al = "left"; else if (nx < 0) al = "right";
        if (ny !== 0) y += ny > 0 ? 6 + i * lh : -6 - (labs.length - 1 - i) * lh;
        else y += -tot / 2 + lh / 2 + i * lh;
        richText(ctx, lab, x, y, { align: al, pal, color: lcol, size: 13 });
      });
    }
    if (t === "S" && p._tlab) { const tl = p.kv.tl || `t = ${p.kv.at}`; richText(ctx, tl, p._tlab[0], p._tlab[1], { pal, size: 12, color: pal.dim, italic: false }); p._tlab = null; }
    // 전압 표시(+ − 와 이름)
    if (p.kv.v != null) {
      const vs = p.kv.vside || (horiz ? (ls === "t" ? "b" : "t") : ls === "r" ? "l" : "r"), [mx, my] = SIDE[vs];
      const span2 = Math.abs(mx) ? hw * Math.abs(ey) + hb * Math.abs(ex) : hw * Math.abs(ex) + hb * Math.abs(ey);
      const off = span2 + 9, along = Math.max(hb, 0.3 * s) * 0.95;
      const pp = [M[0] - ex * along + mx * off, M[1] - ey * along + my * off], pm = [M[0] + ex * along + mx * off, M[1] + ey * along + my * off];
      sign(ctx, pp[0], pp[1], "+", 4, pal.acc); sign(ctx, pm[0], pm[1], "−", 4, pal.acc);
      const al = mx > 0 ? "left" : mx < 0 ? "right" : "center";
      richText(ctx, p.kv.v, M[0] + mx * (off + 3), M[1] + my * (off + 4), { align: al, pal, color: pal.acc, size: 13 });
    }
    // 전류 화살표
    if (p.kv.i != null) {
      const leadLen = c - hb, dir = p.flags.has("iflip") ? -1 : 1;
      let q;
      if (leadLen > 16) q = Wp(leadLen / 2, 0); else q = Wp(c, 0);
      const ox = leadLen > 16 ? 0 : nx * (dd + 4), oy = leadLen > 16 ? 0 : ny * (dd + 4);
      const hx = q[0] + ox, hy = q[1] + oy;
      arrowHead(ctx, hx - dir * ex * 6, hy - dir * ey * 6, hx + dir * ex * 5, hy + dir * ey * 5, 9, pal.acc2);
      const is = p.kv.iside ? SIDE[p.kv.iside] : horiz ? [0, ls === "b" ? 1 : -1] : [ls === "l" ? -1 : 1, 0];
      richText(ctx, p.kv.i, hx + is[0] * 11, hy + is[1] * 12, { align: is[0] > 0 ? "left" : is[0] < 0 ? "right" : "center", pal, color: pal.acc2, size: 13 });
    }
    p._geom = { ax, ay, bx, by, ex, ey, M, hb, hw, nx, ny, dd };
  }
  function sign(ctx, x, y, ch, r, col) {
    ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.lineCap = "round"; ctx.beginPath();
    ctx.moveTo(x - r, y); ctx.lineTo(x + r, y);
    if (ch === "+") { ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); }
    ctx.stroke(); ctx.restore();
  }
  function drawOA(ctx, p, L, pal, col) {
    const [x, y] = p.pts[0], u = L.u, pins = pinsOf(p), fl = p.flags.has("flip");
    const X = L.X, Y = L.Y;
    const lx = X(x - 0.7), rx = X(x + 0.75), ty = Y(y - 0.85), byy = Y(y + 0.85), cy = Y(y);
    ctx.lineWidth = LW; ctx.strokeStyle = pal.line;
    ctx.beginPath(); ctx.moveTo(X(pins.n[0]), Y(pins.n[1])); ctx.lineTo(lx, Y(pins.n[1])); ctx.moveTo(X(pins.p[0]), Y(pins.p[1])); ctx.lineTo(lx, Y(pins.p[1])); ctx.moveTo(rx, cy); ctx.lineTo(X(pins.o[0]), Y(pins.o[1])); ctx.stroke();
    ctx.strokeStyle = col; ctx.fillStyle = pal.bg; ctx.beginPath(); ctx.moveTo(lx, ty); ctx.lineTo(rx, cy); ctx.lineTo(lx, byy); ctx.closePath(); ctx.fill(); ctx.stroke();
    const r = Math.max(3, Math.min(6, u * 0.08)), sx = lx + Math.max(8, u * 0.16);
    sign(ctx, sx, Y(pins.n[1]), "−", r, col); sign(ctx, sx, Y(pins.p[1]), "+", r, col);
    const labs = labelsOf(p);
    if (labs.length) richText(ctx, labs[0], (lx + rx) / 2 + 4, ty - 8, { pal, size: 13 });
    p._geom = { box: [lx, ty, rx, byy] };
  }
  function drawXF(ctx, p, L, pal, col) {
    const [x, y] = p.pts[0], h = +(p.kv.h || 1), u = L.u, X = L.X, Y = L.Y, pins = pinsOf(p);
    const cx1 = X(x - 0.28), cx2 = X(x + 0.28), y0 = Y(y - 0.62 * h), y1 = Y(y + 0.62 * h);
    ctx.lineWidth = LW; ctx.strokeStyle = pal.line;
    ctx.beginPath();
    ctx.moveTo(X(pins.p1[0]), Y(pins.p1[1])); ctx.lineTo(cx1, Y(pins.p1[1])); ctx.lineTo(cx1, y0);
    ctx.moveTo(X(pins.n1[0]), Y(pins.n1[1])); ctx.lineTo(cx1, Y(pins.n1[1])); ctx.lineTo(cx1, y1);
    ctx.moveTo(X(pins.p2[0]), Y(pins.p2[1])); ctx.lineTo(cx2, Y(pins.p2[1])); ctx.lineTo(cx2, y0);
    ctx.moveTo(X(pins.n2[0]), Y(pins.n2[1])); ctx.lineTo(cx2, Y(pins.n2[1])); ctx.lineTo(cx2, y1);
    ctx.stroke();
    ctx.strokeStyle = col; const n = 4, r = (y1 - y0) / (2 * n);
    ctx.beginPath(); for (let i = 0; i < n; i++) ctx.arc(cx1, y0 + r * (2 * i + 1), r, -PI / 2, PI / 2, false); ctx.stroke();
    ctx.beginPath(); for (let i = 0; i < n; i++) ctx.arc(cx2, y0 + r * (2 * i + 1), r, -PI / 2, PI / 2, true); ctx.stroke();
    if (!p.flags.has("nocore")) { ctx.beginPath(); ctx.moveTo(X(x - 0.05), y0); ctx.lineTo(X(x - 0.05), y1); ctx.moveTo(X(x + 0.05), y0); ctx.lineTo(X(x + 0.05), y1); ctx.stroke(); }
    const opp = p.kv.dot2 === "b" || p.flags.has("opp"), dr = Math.max(2.5, u * 0.05);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx1 - Math.max(9, 0.16 * u), y0 + 2, dr, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(cx2 + Math.max(9, 0.16 * u), opp ? y1 - 2 : y0 + 2, dr, 0, TAU); ctx.fill();
    const lab = p.kv.label ?? (p.kv.n != null ? `1 : ${p.kv.n}` : "");
    if (lab && p.kv.show !== "none") richText(ctx, lab, X(x), Y(y - h) - 10, { pal, size: 13, italic: false });
    p._geom = { box: [X(x - 1), Y(y - h), X(x + 1), Y(y + h)] };
  }
  function drawM(ctx, p, L, pal, col) {
    const [x, y] = p.pts[0], pins = pinsOf(p), X = L.X, Y = L.Y, fl = p.flags.has("flip") ? -1 : 1, pm = p.flags.has("p");
    const gx = X(x - 0.38 * fl), chx = X(x - 0.24 * fl), top = Y(y - 0.35), bot = Y(y + 0.35);
    ctx.lineWidth = LW; ctx.strokeStyle = col; ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(X(pins.g[0]), Y(y)); ctx.lineTo(gx - (pm ? 6 * fl : 0), Y(y)); ctx.stroke();
    if (pm) { ctx.beginPath(); ctx.arc(gx - 3 * fl, Y(y), 3, 0, TAU); ctx.fillStyle = pal.bg; ctx.fill(); ctx.stroke(); ctx.fillStyle = col; }
    ctx.beginPath(); ctx.moveTo(gx, Y(y - 0.3)); ctx.lineTo(gx, Y(y + 0.3)); ctx.stroke();
    ctx.lineWidth = LW + 0.8; ctx.beginPath(); ctx.moveTo(chx, Y(y - 0.42)); ctx.lineTo(chx, Y(y + 0.42)); ctx.stroke(); ctx.lineWidth = LW;
    ctx.beginPath(); ctx.moveTo(chx, top); ctx.lineTo(X(x), top); ctx.lineTo(X(x), Y(y - 1)); ctx.moveTo(chx, bot); ctx.lineTo(X(x), bot); ctx.lineTo(X(x), Y(y + 1)); ctx.stroke();
    const sy = pm ? top : bot;
    if (pm) arrowHead(ctx, X(x), sy, chx + 2 * fl, sy, 8, col); else arrowHead(ctx, chx, sy, X(x) - 1 * fl, sy, 8, col);
    const labs = labelsOf(p);
    if (labs.length) richText(ctx, labs[0], X(x) + 8 * fl, Y(y), { pal, size: 13, align: fl > 0 ? "left" : "right" });
    p._geom = { box: [Math.min(X(x - fl), X(x)), Y(y - 1), Math.max(X(x - fl), X(x)), Y(y + 1)] };
  }
  function drawGnd(ctx, pt, L, pal) {
    const [x, y] = L.P(pt), s = Math.max(16, Math.min(L.u * 0.4, 26));
    ctx.save(); ctx.strokeStyle = pal.line; ctx.lineWidth = LW; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + s * 0.45);
    [0.5, 0.33, 0.16].forEach((w, i) => { const yy = y + s * 0.45 + i * s * 0.2; ctx.moveTo(x - w * s, yy); ctx.lineTo(x + w * s, yy); });
    ctx.stroke(); ctx.restore();
  }
  const POS = { t: [0, -1, "center"], b: [0, 1, "center"], l: [-1, 0, "right"], r: [1, 0, "left"], tr: [0.7, -0.9, "left"], tl: [-0.7, -0.9, "right"], br: [0.7, 0.9, "left"], bl: [-0.7, 0.9, "right"] };
  function drawSPDT(ctx, p, L, pal, col, o) {
    const pins = pinsOf(p), [cx, cy] = L.P(pins.c), [axp, ayp] = L.P(pins.a), [bxp, byp] = L.P(pins.b);
    const e = o._S.circuit.by[p.name + ".a"], onA = e ? swOn(e, o.t) : (p.kv.pos || "a") === "a";
    const [tx, ty] = onA ? [axp, ayp] : [bxp, byp];
    ctx.save(); ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = LW;
    for (const [x, y] of [[cx, cy], [axp, ayp], [bxp, byp]]) { ctx.beginPath(); ctx.arc(x, y, 2.8, 0, TAU); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tx, ty); ctx.stroke();
    if (p.kv.at != null) {
      const mx = (axp + bxp) / 2, my = (ayp + byp) / 2, dx = mx - cx, dy = my - cy, dl = Math.hypot(dx, dy) || 1;
      const tl = p.kv.tl || `t = ${p.kv.at}`;
      richText(ctx, tl, mx + (dx / dl) * 16, my + (dy / dl) * 16, { pal, size: 12, color: pal.dim, italic: false });
      const ra = Math.hypot(axp - cx, ayp - cy) * 0.7, a1 = Math.atan2(ayp - cy, axp - cx), a2 = Math.atan2(byp - cy, bxp - cx);
      const from = onA ? a1 : a2, to = onA ? a2 : a1;
      let d = to - from; while (d > PI) d -= TAU; while (d < -PI) d += TAU;
      ctx.strokeStyle = pal.dim; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, ra, from + d * 0.15, from + d * 0.85, d < 0); ctx.stroke();
      const ae = from + d * 0.85, ap = from + d * 0.7;
      arrowHead(ctx, cx + ra * Math.cos(ap), cy + ra * Math.sin(ap), cx + ra * Math.cos(ae), cy + ra * Math.sin(ae), 6, pal.dim);
    }
    ctx.restore();
  }

  /**
   * 회로도 그리기. L = S.layout(w, h).
   * o: {sol: 해(직류·교류·과도의 at(t)), theta: 교류 순간 위상(rad), t: 스위치 상태를 볼 시각,
   *     values: true(기본) 부품 값 글자, showV: true|[마디], showI: true|[부품], colorV, flow: true(전류 점), flowDt: 프레임 간격(s),
   *     iref: 점 속도 기준 전류, hl: {이름: 색}|[이름], dim: [이름], meters: true}
   */
  Ckt.draw = function (ctx, S, L, o = {}) {
    const pal = getPal(o), I = instant(o.sol, o.theta);
    o = Object.assign({}, o, { _S: S });
    if (I && o.colorV) { let vm = 0; for (const n of S.circuit.nodeNames()) { const v = Math.abs(I.v(n)); if (isFinite(v)) vm = Math.max(vm, v); } o._vmax = vm; }
    const hl = Array.isArray(o.hl) ? Object.fromEntries(o.hl.map((n) => [n, pal.acc])) : o.hl || {};
    const dimS = new Set(o.dim || []);
    const colOf = (p) => (hl[p.name] ? pal[hl[p.name]] || hl[p.name] : dimS.has(p.name) ? pal.faint : p.kv.color ? pal[p.kv.color] || p.kv.color : pal.line);
    ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
    // 도선
    for (const w of S.wsegs) {
      ctx.strokeStyle = o.colorV && I ? vColor(I.v(w.node), o._vmax, pal) : pal.line; ctx.lineWidth = LW;
      ctx.beginPath(); ctx.moveTo(...L.P(w.p)); ctx.lineTo(...L.P(w.q)); ctx.stroke();
    }
    // 부품
    for (const p of S.parts) {
      const col = colOf(p);
      if (TWO.has(p.type)) drawTwo(ctx, p, L, pal, o, I, col);
      else if (p.type === "OA") drawOA(ctx, p, L, pal, col);
      else if (p.type === "XF") drawXF(ctx, p, L, pal, col);
      else if (p.type === "M") drawM(ctx, p, L, pal, col);
      else if (p.type === "SPDT") drawSPDT(ctx, p, L, pal, col, o);
      else if (p.type === "GND") drawGnd(ctx, p.pts[0], L, pal);
    }
    // 결합 인덕터 점
    for (const p of S.parts) if (p.type === "K") {
      const l1 = S.by[p.ctrl[0]], l2 = S.by[p.ctrl[1]];
      if (!l1 || !l2 || !l1._geom || !l2._geom) continue;
      const dot = (q, end) => { const g = q._geom, s = end === "b" ? 1 : -1; return [g.M[0] + g.ex * s * g.hb * 0.85 - g.nx * (g.hw + 8), g.M[1] + g.ey * s * g.hb * 0.85 - g.ny * (g.hw + 8)]; };
      const d1 = dot(l1, "a"), d2 = dot(l2, p.kv.dot2 === "b" ? "b" : "a");
      ctx.fillStyle = colOf(p); for (const [x, y] of [d1, d2]) { ctx.beginPath(); ctx.arc(x, y, 3.6, 0, TAU); ctx.fill(); }
      const m1 = l1._geom.M, m2 = l2._geom.M, mx = (m1[0] + m2[0]) / 2, my = (m1[1] + m2[1]) / 2;
      const lab = p.kv.label ?? (p.kv.M ? `M = ${p.kv.M}` : p.kv.k != null ? `k = ${p.kv.k}` : "");
      ctx.save(); ctx.strokeStyle = pal.dim; ctx.lineWidth = 1.2; ctx.beginPath(); const dx = m2[0] - m1[0], dy = m2[1] - m1[1], dl = Math.hypot(dx, dy) || 1;
      const a = [m1[0] + (dx / dl) * (l1._geom.hw + 8), m1[1] + (dy / dl) * (l1._geom.hw + 8)], b = [m2[0] - (dx / dl) * (l2._geom.hw + 8), m2[1] - (dy / dl) * (l2._geom.hw + 8)];
      ctx.moveTo(...a); ctx.quadraticCurveTo(mx - (dy / dl) * 14, my + (dx / dl) * 14, ...b); ctx.stroke();
      arrowHead(ctx, mx - (dy / dl) * 10, my + (dx / dl) * 10, ...b, 6, pal.dim); arrowHead(ctx, mx - (dy / dl) * 10, my + (dx / dl) * 10, ...a, 6, pal.dim);
      ctx.restore();
      if (lab) richText(ctx, lab, mx - (dy / dl) * 24, my + (dx / dl) * 24, { pal, size: 12, color: pal.dim });
    }
    // 접합점
    ctx.fillStyle = pal.line;
    for (const j of S.junctions) { const [x, y] = L.P(j); ctx.beginPath(); ctx.arc(x, y, 3.3, 0, TAU); ctx.fill(); }
    // 마디 이름·단자·글
    for (const p of S.parts) {
      if (p.type === "N" || p.type === "P") {
        const [x, y] = L.P(p.pts[0]);
        if (p.type === "P") { ctx.fillStyle = pal.bg; ctx.strokeStyle = pal.line; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, 4.5, 0, TAU); ctx.fill(); ctx.stroke(); }
        else if (p.flags.has("dot")) { ctx.fillStyle = pal.line; ctx.beginPath(); ctx.arc(x, y, 3.3, 0, TAU); ctx.fill(); }
        const txt = p.text ?? p.kv.label ?? (p.flags.has("hide") ? "" : p.name);
        const [dx, dy, al] = POS[p.kv.pos || (p.type === "P" ? "l" : "tr")] || POS.tr;
        if (txt) richText(ctx, txt, x + dx * 10, y + dy * 11, { pal, size: 13, align: al, color: p.kv.color ? pal[p.kv.color] || p.kv.color : pal.line });
      } else if (p.type === "TXT") {
        const [x, y] = L.P(p.pts[0]);
        richText(ctx, p.text ?? "", x, y, { pal, size: +(p.kv.size || 13), color: p.kv.color ? pal[p.kv.color] || p.kv.color : pal.dim, align: p.kv.align || "center", italic: p.kv.italic === "1" ? true : undefined });
      } else if (p.type === "MESH") {
        const [x, y] = L.P(p.pts[0]), r = Math.max(11, Math.min(L.u * 0.32, 28)), ccw = p.flags.has("ccw"), col = p.kv.color ? pal[p.kv.color] || p.kv.color : pal.acc;
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.5;
        const a0 = -PI * 0.75, a1 = PI * 0.95;
        ctx.beginPath(); ctx.arc(x, y, r, ccw ? -a0 : a0, ccw ? -a1 : a1, ccw); ctx.stroke();
        const ae = ccw ? -a1 : a1, ap = ccw ? ae + 0.3 : ae - 0.3;
        arrowHead(ctx, x + r * Math.cos(ap), y + r * Math.sin(ap), x + r * Math.cos(ae), y + r * Math.sin(ae), 8, col);
        ctx.restore();
        if (p.text) richText(ctx, p.text, x, y, { pal, size: 13, color: col });
      } else if (p.type === "ARROW") {
        const [x1, y1] = L.P(p.pts[0]), [x2, y2] = L.P(p.pts[1]), col = p.kv.color ? pal[p.kv.color] || p.kv.color : pal.acc2;
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, dl = Math.hypot(dx, dy) || 1;
        if (p.flags.has("head")) arrowHead(ctx, mx - (dx / dl) * 6, my - (dy / dl) * 6, mx + (dx / dl) * 5, my + (dy / dl) * 5, 9, col);
        else arrowLine(ctx, x1, y1, x2, y2, { color: col, width: 1.8, head: 8 });
        if (p.text) { const sd = p.kv.lp ? SIDE[p.kv.lp] : Math.abs(dx) >= Math.abs(dy) ? [0, -1] : [1, 0]; richText(ctx, p.text, mx + sd[0] * 12, my + sd[1] * 12, { pal, size: 13, color: col, align: sd[0] > 0 ? "left" : sd[0] < 0 ? "right" : "center" }); }
      }
    }
    // 계기 읽음
    if (I && o.meters !== false) for (const p of S.parts) {
      if ((p.type === "A" || p.type === "VM") && p._geom) {
        const pins = pinsOf(p), val = p.type === "A" ? I.i(p.name) : I.v(S.nodeAt(pins.a)) - I.v(S.nodeAt(pins.b));
        const g = p._geom, tx = g.M[0] + g.nx * (g.dd + 2), ty = g.M[1] + g.ny * (g.dd + 2);
        const mv = I.ac ? (p.type === "A" ? I.raw.i(p.name) : C.sub(I.raw.v(S.nodeAt(pins.a)), I.raw.v(S.nodeAt(pins.b)))) : null;
        pill(ctx, I.ac ? C.pstr(mv, p.type === "A" ? "A" : "V", 3, 0) : Ckt.fmt(clean(val), p.type === "A" ? "A" : "V"), tx, ty, pal, g.nx > 0 ? "left" : g.nx < 0 ? "right" : "center", pal.acc);
      }
    }
    // 전류 흐름 점
    if (I && o.flow) {
      const segs = [];
      for (const p of S.parts) {
        if (TWO.has(p.type) && p.type !== "VM") { const pins = pinsOf(p); segs.push([p.name, [pins.a, pins.b], I.i(p.name)]); }
        else if (p.type === "SPDT") { const pins = pinsOf(p), e = S.circuit.by[p.name + ".a"], onA = e ? swOn(e, o.t) : true; segs.push([p.name, [pins.c, onA ? pins.a : pins.b], I.i(p.name + (onA ? ".a" : ".b"))]); }
        else if (p.type === "OA") { const pins = pinsOf(p), [x, y] = p.pts[0]; segs.push([p.name, [[x + 0.75, y], pins.o], I.i(p.name)]); }
        else if (p.type === "M") { const pins = pinsOf(p), x = I.i(p.name); segs.push([p.name + "d", [pins.d, [pins.d[0], (pins.d[1] + pins.s[1]) / 2]], x], [p.name + "s", [[pins.s[0], (pins.d[1] + pins.s[1]) / 2], pins.s], x]); }
        else if (p.type === "XF") { const pins = pinsOf(p), e = S.circuit.by[p.name]; if (e) { const i1 = I.i(p.name), i2 = -i1 / e.value; const [x, y] = p.pts[0], h = +(p.kv.h || 1); segs.push([p.name + "1", [pins.p1, [x - 0.28, y - h], [x - 0.28, y + h], pins.n1], i1], [p.name + "2", [pins.p2, [x + 0.28, y - h], [x + 0.28, y + h], pins.n2], i2]); } }
      }
      const wf = S._wireFlows(I);
      for (const w of S.wsegs) segs.push([w.id, [w.p, w.q], wf.get(w.id) || 0]);
      let imax = 0;
      for (const [, , i] of segs) if (isFinite(i)) imax = Math.max(imax, Math.abs(i));
      if (I.ac) for (const p of S.parts) if (TWO.has(p.type) && S.circuit.by[p.name]) imax = Math.max(imax, I.amp(p.name) || 0);
      const iMin = o.iMin ?? 1e-9;
      S._iref = o.iref || Math.max(imax, iMin, (S._iref || 0) * Math.pow(0.5, (o.flowDt || 0) / 0.6));
      const iref = S._iref || 1, vmax = o.flowSpeed || 70, spacing = 18, dt = o.flowDt || 0;
      ctx.fillStyle = o.flowColor ? pal[o.flowColor] || o.flowColor : pal.acc2;
      for (const [id, pts, i] of segs) {
        if (!isFinite(i) || Math.abs(i) < Math.max(iref * 2e-3, iMin)) continue;
        const sp = (vmax * i) / iref;
        const ph = ((S.phase[id] || 0) + sp * dt) % spacing;
        S.phase[id] = ph;
        const P = pts.map((q) => L.P(q));
        let acc = 0;
        for (let k = 0; k + 1 < P.length; k++) {
          const [x1, y1] = P[k], [x2, y2] = P[k + 1], sl = Math.hypot(x2 - x1, y2 - y1);
          if (sl < 1) continue;
          let d = (((ph - acc) % spacing) + spacing) % spacing;
          for (; d < sl; d += spacing) { const f = d / sl; ctx.beginPath(); ctx.arc(x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, 2.6, 0, TAU); ctx.fill(); }
          acc += sl;
        }
      }
    }
    // 마디 전압·부품 전류 표시
    if (I && o.showV) {
      const list = o.showV === true ? S.parts.filter((p) => p.type === "N" || p.type === "P").map((p) => p.name) : o.showV;
      for (const nm of list) {
        const q = S.parts.find((p) => (p.type === "N" || p.type === "P") && p.name === nm);
        if (!q) continue;
        const [x, y] = L.P(q.pts[0]), [dx, dy, al] = POS[q.kv.vpos || q.kv.pos || (q.type === "P" ? "l" : "tr")] || POS.tr;
        const hasTxt = !(q.flags.has("hide")) && (q.text ?? q.kv.label ?? q.name);
        pill(ctx, I.ac ? C.pstr(I.raw.v(nm), "V", 3, 0) : Ckt.fmt(clean(I.v(nm)), "V"), x + dx * 12, y + dy * 12 + (hasTxt ? (dy >= 0 ? 17 : -17) : 0), pal, al, pal.acc);
      }
    }
    if (I && o.showI) {
      const list = o.showI === true ? S.parts.filter((p) => ["R", "C", "L", "V", "I", "Z", "LAMP", "BAT"].includes(p.type)).map((p) => p.name) : o.showI;
      for (const nm of list) {
        const p = S.by[nm]; if (!p || !p._geom) continue;
        const g = p._geom, i = I.ac ? C.abs(I.raw.i(nm)) : I.i(nm); if (!isFinite(i)) continue;
        const side = p.kv.ipos ? SIDE[p.kv.ipos] : [-g.nx, -g.ny], off = (Math.abs(side[0]) ? g.hw * Math.abs(g.ey) + g.hb * Math.abs(g.ex) : g.hw * Math.abs(g.ex) + g.hb * Math.abs(g.ey)) + 12;
        const cx = g.M[0] + side[0] * off, cy = g.M[1] + side[1] * off, dir = i >= 0 ? 1 : -1, hl2 = 12;
        if (Math.abs(i) > 1e-15) arrowLine(ctx, cx - dir * g.ex * hl2, cy - dir * g.ey * hl2, cx + dir * g.ex * hl2, cy + dir * g.ey * hl2, { color: pal.acc2, width: 1.8, head: 7 });
        pill(ctx, I.ac ? C.pstr(I.raw.i(nm), "A", 3, 0) : Ckt.fmt(clean(Math.abs(i)), "A"), cx + side[0] * 14, cy + side[1] * 14, pal, side[0] > 0 ? "left" : side[0] < 0 ? "right" : "center", pal.acc2);
      }
    }
    ctx.restore();
  };
  const clean = (x) => (Math.abs(x) < 1e-13 ? 0 : x);
  Ckt.clean = clean;
  function pill(ctx, txt, x, y, pal, align, color) {
    ctx.save(); ctx.font = `600 12px ${pal.mono}`;
    const w = ctx.measureText(txt).width + 10, h = 18;
    const x0 = align === "left" ? x : align === "right" ? x - w : x - w / 2;
    ctx.fillStyle = pal.bg; ctx.strokeStyle = color; ctx.lineWidth = 1.2;
    ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x0, y - h / 2, w, h, 6); else ctx.rect(x0, y - h / 2, w, h); ctx.fill(); ctx.stroke();
    ctx.fillStyle = color; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(txt, x0 + w / 2, y + 0.5);
    ctx.restore();
  }
  Ckt.pill = pill;
  /** 화면 좌표의 부품 찾기 */
  Schematic.prototype.hitTest = function (L, x, y) {
    let best = null, bd = 14;
    for (const p of this.parts) {
      const g = p._geom; if (!g) continue;
      if (g.box) { const [x0, y0, x1, y1] = g.box; if (x >= Math.min(x0, x1) - 4 && x <= Math.max(x0, x1) + 4 && y >= Math.min(y0, y1) - 4 && y <= Math.max(y0, y1) + 4) return p.name; continue; }
      const dx = g.bx - g.ax, dy = g.by - g.ay, l2 = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((x - g.ax) * dx + (y - g.ay) * dy) / l2));
      const d = Math.hypot(g.ax + t * dx - x, g.ay + t * dy - y) - (Math.abs(t - 0.5) < 0.3 ? g.hw : 0);
      if (d < bd) { bd = d; best = p.name; }
    }
    if (!best) for (const p of this.parts) if (p.type === "SPDT") { const pins = pinsOf(p), [cx, cy] = L.P(pins.c); if (Math.hypot(cx - x, cy - y) < L.u * 0.8) return p.name; }
    return best;
  };

  /**
   * 대화형 회로도 보기. el: 캔버스 id 또는 요소, S: 회로도(또는 spec 문자열).
   * o: {analysis: 'dc'(기본) | {ac: f} | false | (circuit, view) => 해, flow, showV, showI, colorV, values,
   *     edit: {R1: {min, max, log: true, step, snap:'E12'}}, toggle: true(스위치 누르기), omega: 교류 표시 회전 속도(rad/s),
   *     onChange(view), onSolve(sol, view), onClick(name, view), overlay(ctx, view), onFrame(dt, view), aspect, maxUnit, margin}
   * 반환 view: {S, cv, sol, L, theta, t, solve(), update(), redraw(), set(이름, 값), xy([gx,gy]) → [px,py]}
   */
  Ckt.view = function (el, S, o = {}) {
    if (!(S instanceof Schematic)) S = Ckt.schematic(S, o);
    const V = { S, sol: null, theta: o.theta || 0, t: o.t, o, _dt: 0 };
    V.solve = () => {
      try {
        const a = o.analysis;
        V.sol = a === false ? null : typeof a === "function" ? a(S.circuit, V) : a && a.ac != null ? S.circuit.ac(a.ac) : S.circuit.dc({ t: V.t });
      } catch (e) { console.warn("Ckt.view:", e); V.sol = null; }
      if (o.onSolve) o.onSolve(V.sol, V);
      return V.sol;
    };
    V.solve();
    // 글자는 화면 px로 고정이라 격자 한 칸이 작아지면(좁은 화면) 글자 몫이 커진다 → 실제 칸 크기로 다시 잰 경계를 칸 크기별로 캐시
    const bcache = {};
    const measure = (unit) => {
      const key = Math.round(unit / 4) * 4;
      if (bcache[key]) return bcache[key];
      let b = o.bounds;
      if (!b) { try { b = S.tightBounds(Object.assign({}, o, { sol: V.sol, theta: V.theta, t: V.t, unit: key })); } catch (e) { b = S.bounds(0.6); } }
      if (o.edit) { const k = 22 / key; b = [b[0] - k, b[1], b[2] + k, b[3]]; }
      if (o.margin != null) b = [b[0] - o.margin, b[1] - o.margin, b[2] + o.margin, b[3] + o.margin];
      return (bcache[key] = b);
    };
    let b = (V.bounds = measure(64));
    const asp = o.aspect || Math.max(o.minAspect || 0.3, Math.min(o.maxAspect || 0.8, (b[3] - b[1]) / (b[2] - b[0])));
    let drag = null, hover = null;
    V.xy = (p) => (V.L ? V.L.P(p) : [0, 0]);
    V.cv = SB.canvas(el, (ctx, w, h) => {
      const lo = Object.assign({}, o, { pad: o.pad ?? 4 });
      V.L = S.layout(w, h, Object.assign(lo, { bounds: V.bounds }));
      if (!o.bounds) for (let k = 0; k < 2; k++) {
        const nb = measure(V.L.u);
        if (nb === V.bounds) break;
        V.bounds = nb; V.L = S.layout(w, h, Object.assign(lo, { bounds: nb }));
      }
      Ckt.draw(ctx, S, V.L, Object.assign({}, o, { sol: V.sol, theta: V.theta, t: V.t, flowDt: V._dt, hl: Object.assign({}, o.hl || {}, drag ? { [drag.name]: "acc" } : hover && o.edit && o.edit[hover] ? { [hover]: "acc" } : {}) }));
      V._dt = 0;
      if (o.edit) for (const nm in o.edit) { const p = S.by[nm]; if (p && p._geom && p._geom.M) knob(ctx, p._geom, getPal(o)); }
      if (drag && drag.bubble) pill(ctx, drag.bubble, drag.x, drag.y - 26, getPal(o), "center", getPal(o).acc);
      if (o.overlay) o.overlay(ctx, V);
    }, { aspect: asp, minHeight: o.minHeight || 150, maxHeight: o.maxHeight || 440 });
    V.redraw = () => V.cv.redraw();
    V.update = () => { V.solve(); V.cv.redraw(); if (o.onChange) o.onChange(V); };
    V.set = (name, v) => { S.set(name, v); V.update(); };
    if (o.flow || o.animate || o.omega) {
      V.loop = SB.loop(V.cv.canvas, (dt) => { V._dt = dt; if (o.omega) V.theta += o.omega * dt; if (o.onFrame) o.onFrame(dt, V); V.cv.redraw(); });
    }
    const cvs = V.cv.canvas, pos = (e) => { const r = cvs.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    if (o.edit) cvs.style.touchAction = "none";
    cvs.addEventListener("pointerdown", (e) => {
      if (!V.L) return;
      const [x, y] = pos(e), nm = S.hitTest(V.L, x, y);
      if (!nm) return;
      const p = S.by[nm];
      if (o.edit && o.edit[nm]) {
        drag = { name: nm, y0: y, v0: S.get(nm), x, y, spec: o.edit[nm] };
        cvs.setPointerCapture(e.pointerId); e.preventDefault();
        drag.bubble = `${nameTex(nm).replace(/_\{?([^}]*)\}?/, "$1")} = ${valueLabel(p) || Ckt.fmt(drag.v0)}`;
        V.cv.redraw();
      } else if ((p.type === "S" || p.type === "SPDT") && o.toggle !== false) { S.toggle(nm); V.update(); }
      if (o.onClick) o.onClick(nm, V);
    });
    cvs.addEventListener("pointermove", (e) => {
      const [x, y] = pos(e);
      if (!drag) {
        if (!V.L) return;
        const nm = S.hitTest(V.L, x, y), p = nm && S.by[nm];
        const was = hover; hover = nm;
        cvs.style.cursor = nm && o.edit && o.edit[nm] ? "ns-resize" : p && (p.type === "S" || p.type === "SPDT") && o.toggle !== false ? "pointer" : "";
        if (o.edit && was !== hover && !V.loop) V.cv.redraw();
        return;
      }
      const sp = drag.spec, dy = drag.y0 - y;
      let v = typeof drag.v0 === "number" ? drag.v0 : Ckt.parseVal(drag.v0);
      if (sp.log !== false && v > 0 && (sp.log || sp.min > 0)) v = v * Math.pow(10, dy / (sp.pxPerDecade || 110));
      else v = v + (dy / 8) * (sp.step || (sp.max - sp.min) / 50 || 1);
      if (sp.min != null) v = Math.max(sp.min, v);
      if (sp.max != null) v = Math.min(sp.max, v);
      if (sp.snap) v = Ckt.nearestE(v, parseInt(String(sp.snap).replace(/\D/g, ""), 10) || 12);
      else if (sp.step) v = Math.round(v / sp.step) * sp.step;
      else v = Number(v.toPrecision(3));
      S.set(drag.name, v);
      drag.bubble = `${drag.name} = ${valueLabel(S.by[drag.name]) || Ckt.fmt(v)}`;
      drag.x = x; drag.y = y;
      V.update();
    });
    const end = () => { if (drag) { drag = null; V.cv.redraw(); } };
    cvs.addEventListener("pointerup", end); cvs.addEventListener("pointercancel", end);
    return V;
  };
  function knob(ctx, g, pal) {
    const x = g.M[0] - g.nx * (g.hw + 12), y = g.M[1] - g.ny * (g.hw + 12);
    ctx.save(); ctx.fillStyle = pal.bg; ctx.strokeStyle = pal.acc; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x, y, 11, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.fillStyle = pal.acc; ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x - 3, y - 1.5); ctx.lineTo(x + 3, y - 1.5); ctx.closePath(); ctx.moveTo(x, y + 5); ctx.lineTo(x - 3, y + 1.5); ctx.lineTo(x + 3, y + 1.5); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  /* ======================================================================
     SVG 출력 (정적 그림): 캔버스 API 일부를 흉내 내는 기록기
     ====================================================================== */
  let measureCtx = null;
  function SvgCtx(w, h) {
    this.out = []; this.st = { m: [1, 0, 0, 1, 0, 0], lineWidth: 1, strokeStyle: "#000", fillStyle: "#000", font: "12px sans-serif", textAlign: "start", textBaseline: "alphabetic", globalAlpha: 1, dash: [], lineCap: "butt", lineJoin: "miter" };
    this.stack = []; this.d = ""; this.canvas = { width: w, height: h }; this.e = [Infinity, Infinity, -Infinity, -Infinity];
  }
  const SP = SvgCtx.prototype;
  for (const k of ["lineWidth", "strokeStyle", "fillStyle", "font", "textAlign", "textBaseline", "globalAlpha", "lineCap", "lineJoin"]) Object.defineProperty(SP, k, { get() { return this.st[k]; }, set(v) { this.st[k] = v; } });
  SP.save = function () { this.stack.push(Object.assign({}, this.st, { m: this.st.m.slice(), dash: this.st.dash.slice() })); };
  SP.restore = function () { if (this.stack.length) this.st = this.stack.pop(); };
  SP.getTransform = function () { return { a: 1 }; };
  SP.setTransform = function (a, b, c, d, e, f) { this.st.m = [a, b, c, d, e, f]; };
  SP.transform = function (a, b, c, d, e, f) { const m = this.st.m; this.st.m = [m[0] * a + m[2] * b, m[1] * a + m[3] * b, m[0] * c + m[2] * d, m[1] * c + m[3] * d, m[0] * e + m[2] * f + m[4], m[1] * e + m[3] * f + m[5]]; };
  SP.translate = function (x, y) { this.transform(1, 0, 0, 1, x, y); };
  SP.rotate = function (a) { const c = Math.cos(a), s = Math.sin(a); this.transform(c, s, -s, c, 0, 0); };
  SP.scale = function (x, y) { this.transform(x, 0, 0, y, 0, 0); };
  SP.tp = function (x, y) { const m = this.st.m; return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]; };
  const f2 = (v) => +v.toFixed(2);
  SP.ext = function (x, y, r = 0) { const e = this.e; if (x - r < e[0]) e[0] = x - r; if (y - r < e[1]) e[1] = y - r; if (x + r > e[2]) e[2] = x + r; if (y + r > e[3]) e[3] = y + r; };
  SP.beginPath = function () { this.d = ""; this.cur = null; };
  SP.moveTo = function (x, y) { const [a, b] = this.tp(x, y); this.ext(a, b); this.d += `M${f2(a)} ${f2(b)}`; this.cur = [a, b]; };
  SP.lineTo = function (x, y) { const [a, b] = this.tp(x, y); this.ext(a, b); this.d += this.cur ? `L${f2(a)} ${f2(b)}` : `M${f2(a)} ${f2(b)}`; this.cur = [a, b]; };
  SP.closePath = function () { this.d += "Z"; };
  SP.quadraticCurveTo = function (cx, cy, x, y) { const [a, b] = this.tp(cx, cy), [c, d] = this.tp(x, y); this.d += `Q${f2(a)} ${f2(b)} ${f2(c)} ${f2(d)}`; this.cur = [c, d]; };
  SP.bezierCurveTo = function (x1, y1, x2, y2, x, y) { const p1 = this.tp(x1, y1), p2 = this.tp(x2, y2), p = this.tp(x, y); this.d += `C${p1.map(f2).join(" ")} ${p2.map(f2).join(" ")} ${p.map(f2).join(" ")}`; this.cur = p; };
  SP.rect = function (x, y, w, h) { this.moveTo(x, y); this.lineTo(x + w, y); this.lineTo(x + w, y + h); this.lineTo(x, y + h); this.closePath(); };
  SP.roundRect = function (x, y, w, h) { this.rect(x, y, w, h); };
  SP.arc = function (x, y, r, a0, a1, ccw) {
    const m = this.st.m, sc = Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2])), R = r * sc;
    let sweep = a1 - a0;
    if (!ccw && sweep < 0) sweep = (sweep % TAU) + TAU;
    if (ccw && sweep > 0) sweep = (sweep % TAU) - TAU;
    if (!ccw && a1 - a0 >= TAU - 1e-9) sweep = TAU;
    if (ccw && a0 - a1 >= TAU - 1e-9) sweep = -TAU;
    const pt = (a) => this.tp(x + r * Math.cos(a), y + r * Math.sin(a));
    const s0 = pt(a0);
    for (let k = 0; k <= 16; k++) { const q = pt(a0 + (sweep * k) / 16); this.ext(q[0], q[1]); }
    this.d += this.cur ? `L${f2(s0[0])} ${f2(s0[1])}` : `M${f2(s0[0])} ${f2(s0[1])}`;
    const n = Math.abs(sweep) > PI * 1.5 ? 2 : 1;
    for (let k = 1; k <= n; k++) {
      const a = a0 + (sweep * k) / n, e = pt(a), large = Math.abs(sweep / n) > PI ? 1 : 0, sw = sweep > 0 ? 1 : 0;
      this.d += `A${f2(R)} ${f2(R)} 0 ${large} ${sw} ${f2(e[0])} ${f2(e[1])}`;
      this.cur = e;
    }
  };
  SP.ellipse = function (x, y, rx, ry, rot, a0, a1, ccw) { this.arc(x, y, rx, a0, a1, ccw); };
  SP.clip = function () {};
  SP.setLineDash = function (a) { this.st.dash = a || []; };
  SP.attrs = function (stroke) {
    const s = this.st, op = s.globalAlpha < 1 ? ` opacity="${f2(s.globalAlpha)}"` : "";
    if (!stroke) return `fill="${s.fillStyle}" stroke="none"${op}`;
    const m = s.m, sc = Math.sqrt(Math.abs(m[0] * m[3] - m[1] * m[2]));
    return `fill="none" stroke="${s.strokeStyle}" stroke-width="${f2(s.lineWidth * sc)}" stroke-linecap="${s.lineCap}" stroke-linejoin="${s.lineJoin}"${s.dash.length ? ` stroke-dasharray="${s.dash.join(" ")}"` : ""}${op}`;
  };
  SP.stroke = function () { if (this.d) this.out.push(`<path d="${this.d}" ${this.attrs(true)}/>`); };
  SP.fill = function () { if (this.d) this.out.push(`<path d="${this.d}" ${this.attrs(false)}/>`); };
  SP.fillRect = function (x, y, w, h) { const d0 = this.d; this.beginPath(); this.rect(x, y, w, h); this.fill(); this.d = d0; };
  SP.strokeRect = function (x, y, w, h) { const d0 = this.d; this.beginPath(); this.rect(x, y, w, h); this.stroke(); this.d = d0; };
  SP.clearRect = function () {};
  SP.measureText = function (t) {
    if (!measureCtx && root.document) measureCtx = document.createElement("canvas").getContext("2d");
    if (measureCtx) { measureCtx.font = this.st.font.replace(/var\(--font\)/, getComputedStyle(document.body).getPropertyValue("--font") || "sans-serif").replace(/var\(--mono\)/, getComputedStyle(document.body).getPropertyValue("--mono") || "monospace"); return measureCtx.measureText(t); }
    const m = /(\d+(?:\.\d+)?)px/.exec(this.st.font); return { width: String(t).length * 0.58 * (m ? +m[1] : 12) };
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  SP.text = function (t, x, y, stroke) {
    const [a, b] = this.tp(x, y), s = this.st;
    const anchor = s.textAlign === "center" ? "middle" : s.textAlign === "right" || s.textAlign === "end" ? "end" : "start";
    const m = /(\d+(?:\.\d+)?)px/.exec(s.font), fs = m ? +m[1] : 12;
    const dy = s.textBaseline === "middle" ? fs * 0.35 : s.textBaseline === "top" || s.textBaseline === "hanging" ? fs * 0.8 : s.textBaseline === "bottom" ? -fs * 0.2 : 0;
    const tw = this.measureText(t).width, ax = anchor === "middle" ? a - tw / 2 : anchor === "end" ? a - tw : a;
    this.ext(ax, b + dy - fs * 0.85); this.ext(ax + tw, b + dy + fs * 0.25);
    const paint = stroke ? `fill="none" stroke="${s.strokeStyle}" stroke-width="${f2(s.lineWidth)}" stroke-linejoin="round"` : `fill="${s.fillStyle}"`;
    this.out.push(`<text x="${f2(a)}" y="${f2(b + dy)}" text-anchor="${anchor}" xml:space="preserve" style="font:${esc(s.font)};white-space:pre" ${paint}>${esc(t)}</text>`);
  };
  SP.fillText = function (t, x, y) { this.text(t, x, y, false); };
  SP.strokeText = function (t, x, y) { this.text(t, x, y, true); };
  const SVG_PAL = { line: "var(--text)", dim: "var(--text-dim)", faint: "var(--text-faint)", acc: "var(--accent)", acc2: "var(--accent-2)", bg: "var(--bg-elev)", ok: "var(--ok)", warn: "var(--warn)", bad: "var(--bad)", grid: "var(--grid)", axis: "var(--axis)", font: "var(--font)", mono: "var(--mono)" };
  Ckt.SvgCtx = SvgCtx;
  /** 정적 SVG 문자열. o: {unit: 격자 한 칸 px(기본 56), label: aria-label, 그리고 Ckt.draw 옵션} */
  Ckt.svg = function (S, o = {}) {
    if (!(S instanceof Schematic)) S = Ckt.schematic(S, o);
    const [x0, y0, x1, y1] = S.bounds(o.margin ?? 0.6), u = +(o.unit || 56);
    const w = Math.round((x1 - x0) * u + 16), h = Math.round((y1 - y0) * u + 16);
    const ctx = new SvgCtx(w, h), L = S.layout(w, h, Object.assign({}, o, { maxUnit: u }));
    Ckt.draw(ctx, S, L, Object.assign({ pal: SVG_PAL }, o));
    const e = ctx.e, pd = o.pad ?? 6;
    const vx = Math.floor(e[0] - pd), vy = Math.floor(e[1] - pd), vw = Math.ceil(e[2] - e[0] + 2 * pd), vh = Math.ceil(e[3] - e[1] + 2 * pd);
    return `<svg class="ckt-svg" viewBox="${vx} ${vy} ${vw} ${vh}" role="img" aria-label="${esc(o.label || "회로도")}" style="max-width:${Math.round(vw * (o.scale || 1))}px;margin:0 auto">${ctx.out.join("")}</svg>`;
  };
  /** 요소 안에 정적 회로도 넣기 */
  Ckt.figure = function (el, spec, o = {}) {
    if (typeof el === "string") el = document.getElementById(el);
    if (!el) return null;
    try { el.innerHTML = Ckt.svg(spec, o); } catch (e) { console.error("Ckt.figure:", e); el.textContent = "회로도 오류: " + e.message; }
    return el;
  };
  /**
   * <div class="ckt" data-ckt="…"> 자동 그리기. 선택 속성:
   *  data-unit(격자 한 칸 px, 기본 56) data-scale data-label
   *  data-solve="dc" | "ac:1k" (풀어서 값 표시) data-show="v" | "i" | "vi" (N·P 마디 전압 / 소자 전류 모두)
   *  data-show-v="a,b" data-show-i="R1,R2" (골라서) data-hl="R1,R2"(강조) data-dim="R3"(흐리게) data-t="1m"(스위치 상태를 볼 시각)
   */
  Ckt.renderAll = function (rootEl) {
    (rootEl || document).querySelectorAll("[data-ckt]").forEach((el) => {
      if (el._ckt) return; el._ckt = true;
      const d = el.dataset, list = (x) => x.split(",").map((q) => q.trim()).filter(Boolean);
      const o = { unit: d.unit ? +d.unit : undefined, label: d.label || el.closest("figure")?.querySelector("figcaption")?.textContent?.slice(0, 120), scale: d.scale ? +d.scale : undefined };
      try {
        const S = Ckt.schematic(d.ckt);
        if (d.t != null) o.t = Ckt.parseVal(d.t);
        if (d.solve) { const a = d.solve.trim(); o.sol = a === "dc" ? S.dc({ t: o.t }) : /^ac:/.test(a) ? S.ac(Ckt.parseVal(a.slice(3))) : null; if (!o.sol) console.error("Ckt.renderAll: 회로를 풀 수 없습니다(특이 행렬 — 떠 있는 마디, 전압원 고리, 단락된 전원?)", d.ckt); }
        if (d.show) { if (/v/.test(d.show)) o.showV = true; if (/i/.test(d.show)) o.showI = true; }
        if (d.showV) o.showV = list(d.showV);
        if (d.showI) o.showI = list(d.showI);
        if (d.hl) o.hl = list(d.hl);
        if (d.dim) o.dim = list(d.dim);
        el.innerHTML = Ckt.svg(S, o);
      } catch (e) { console.error("Ckt.renderAll:", e); el.textContent = "회로도 오류: " + e.message; }
    });
  };
  if (root.document) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => Ckt.renderAll());
    else setTimeout(() => Ckt.renderAll(), 0);
  }
})(typeof window !== "undefined" ? window : globalThis);
