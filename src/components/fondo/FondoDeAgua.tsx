import { useEffect, useRef, useState } from 'react';
import { esLiviano, esTactil } from '../../lib/aparato';

/** El fondo de toda la web: agua de noche con la luz del logo (violeta,
 * azul y coral) quebrándose en el fondo, como en una pileta iluminada.
 *
 * Se dibuja con un solo shader de WebGL a resolución reducida — el agua es
 * borrosa por naturaleza, así que no se pierde nada y la placa de video
 * trabaja mucho menos. Lo que la hace viva:
 *   · el mouse deja ondas al moverse, y un clic (o un toque) una más fuerte;
 *   · al bajar por la página, el agua se corre con el scroll;
 *   · con la pestaña escondida no dibuja nada.
 * Se ve igual en PC y en el celular: la resolución se calcula sobre los
 * píxeles REALES de la pantalla (un celular tiene 3 por cada píxel CSS;
 * medirla en píxeles CSS la dejaba al 15 % y se veía pixelada), con un tope
 * por aparato y una calidad que se ajusta sola según los cuadros que
 * logra. Sin mouse, las ondas salen al tocar.
 * Con "menos movimiento" pedido en el sistema se dibuja un solo cuadro
 * quieto. Sin WebGL queda un degradado del mismo color, nada se rompe. */

const MAX_ONDAS = 10;
/** Hasta 60 cuadros por segundo en cualquier aparato (en pantallas de
 * 120 Hz se dibuja uno de cada dos). */
const CUADRO_MINIMO_MS = 15;
/** Tope de píxeles del lienzo: ningún aparato dibuja más que esto, por
 * grande o densa que sea su pantalla. */
const PIXELES_MAX = esLiviano ? 450_000 : 1_100_000;
/** Calidad: qué fracción de los píxeles REALES de la pantalla (por lado)
 * se dibujan. Arranca en el máximo y se ajusta sola (ver el bucle). */
const CALIDAD_MAX = esLiviano ? 0.55 : 0.6;
const CALIDAD_MIN = 0.22;

const VERTICES = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

const FRAGMENTOS = `
// Precisión alta siempre que la placa la tenga. En un celular "mediump" es
// de 16 bits: los cálculos de la luz (números cerca de 250) y el tiempo se
// redondeaban a saltos y el agua salía en bloques, como píxeles gigantes.
// En PC mediump ya es de 32 bits, por eso allá se veía bien.
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#define DESPLAZO 250.0
#else
precision mediump float;
#define DESPLAZO 12.0
#endif
uniform vec2 uRes;      // tamaño en píxeles CSS
uniform float uEscala;  // píxeles del lienzo por píxel CSS
uniform float uTiempo;
uniform float uScroll;
uniform float uClaro;
uniform vec2 uMouse;
uniform vec4 uOndas[${MAX_ONDAS}];

const float TAU = 6.28318530718;

// Cáusticas: la luz que se concentra en líneas al atravesar la superficie.
float caustica(vec2 uv, float t) {
  vec2 p = mod(uv * TAU, TAU) - DESPLAZO;
  vec2 i = p;
  float c = 1.0;
  float fuerza = 0.005;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / fuerza), p.y / (cos(i.y + tt) / fuerza)));
  }
  c /= 4.0;
  c = 1.17 - pow(c, 1.4);
  return pow(abs(c), 8.0);
}

void main() {
  // Todo se calcula en píxeles CSS: el agua se ve igual a cualquier
  // resolución del lienzo, y las ondas miden lo mismo en PC y celular.
  vec2 px = gl_FragCoord.xy / uEscala;
  vec2 uv = px / uRes.y;

  // Las ondas que dejó el mouse: anillos que se abren y se apagan.
  vec2 desvio = vec2(0.0);
  float brillo = 0.0;
  for (int k = 0; k < ${MAX_ONDAS}; k++) {
    vec4 o = uOndas[k];
    float edad = uTiempo - o.z;
    if (o.w <= 0.0 || edad < 0.0 || edad > 4.0) continue;
    vec2 d = px - o.xy;
    float dist = length(d);
    float frente = edad * 400.0;
    float anillo = exp(-pow((dist - frente) / 67.0, 2.0));
    float ola = sin(dist * 0.054 - edad * 12.0) * anillo * exp(-edad * 1.1) * o.w;
    desvio += (dist > 0.0 ? d / dist : vec2(0.0)) * ola * 0.035;
    brillo += ola * 0.5;
  }

  vec2 agua = uv * 1.5 + vec2(0.0, uScroll * 0.00045) + desvio;
  float t = uTiempo * 0.32;
  float c = caustica(agua, t);
  float c2 = caustica(agua * 1.7 + 3.1, t * 1.3);
  float luz = clamp(c * 0.9 + c2 * 0.45, 0.0, 1.6);

  // El color de la luz va cambiando entre los tres del logo.
  float mezcla = sin(uv.x * 1.4 + uv.y * 0.8 + uTiempo * 0.08) * 0.5 + 0.5;
  vec3 violeta = vec3(0.62, 0.34, 0.97);
  vec3 azul = vec3(0.22, 0.57, 1.0);
  vec3 coral = vec3(1.0, 0.48, 0.44);
  vec3 tinte = mix(violeta, azul, mezcla);
  tinte = mix(tinte, coral, smoothstep(0.75, 1.0, sin(uv.y * 0.9 - uTiempo * 0.05) * 0.5 + 0.5) * 0.45);

  // Cerca del mouse el agua se ilumina un poco, como una linterna.
  float cerca = exp(-length(px - uMouse) / (uRes.y * 0.28));

  vec2 n = px / uRes;
  vec3 color;
  if (uClaro > 0.5) {
    // Agua de día: turquesa más hondo abajo, más claro arriba, con la luz
    // del sol quebrándose en líneas blancas — como una pileta.
    float vaiven = sin(uv.x * 2.0 + uTiempo * 0.22) * sin(uv.y * 1.6 - uTiempo * 0.18);
    vec3 fondo = mix(vec3(0.62, 0.83, 0.94), vec3(0.83, 0.93, 0.98), n.y) + vec3(-0.02, 0.0, 0.015) * vaiven;
    color = fondo + vec3(1.0) * clamp(luz * 0.42 + max(brillo, 0.0) * 0.4, 0.0, 0.6);
    // Un toque de los colores del logo en los reflejos, sin teñir el agua.
    color = mix(color, tinte, clamp(luz * 0.08 + cerca * 0.05, 0.0, 0.15));
  } else {
    // Agua profunda: azul noche abajo, violeta arriba, con un vaivén lento.
    float ola = sin(uv.x * 2.2 + uTiempo * 0.25) * sin(uv.y * 1.7 - uTiempo * 0.2);
    vec3 fondo = mix(vec3(0.02, 0.04, 0.11), vec3(0.06, 0.04, 0.15), n.y) + vec3(0.0, 0.012, 0.025) * ola;
    color = fondo + tinte * (luz * 0.5 + max(brillo, 0.0) * 0.45 + cerca * 0.09);
    // Más oscuro en los bordes, para que el texto se lea siempre.
    color *= 0.72 + 0.28 * (1.0 - pow(abs(n.x - 0.5) * 1.6, 2.0));
  }
  gl_FragColor = vec4(color, 1.0);
}
`;

function compilar(gl: WebGLRenderingContext, tipo: number, fuente: string) {
  const s = gl.createShader(tipo);
  if (!s) return null;
  gl.shaderSource(s, fuente);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    // Queda en la consola por qué: sin esto, el agua cae al degradado de
    // respaldo sin decir nada.
    console.warn('FondoDeAgua: no compiló el shader —', gl.getShaderInfoLog(s));
    gl.deleteShader(s);
    return null;
  }
  return s;
}

const esClaro = () => document.documentElement.getAttribute('data-theme') === 'light';

export default function FondoDeAgua() {
  const lienzo = useRef<HTMLCanvasElement>(null);
  const [sinWebGL, setSinWebGL] = useState(false);
  // Android le quita el contexto de WebGL a la página cuando la app se va
  // al fondo o le falta memoria. Cada vez que el sistema lo devuelve, se
  // arma todo de nuevo sobre un lienzo nuevo (la clave del <canvas>).
  const [generacion, setGeneracion] = useState(0);

  useEffect(() => {
    const canvas = lienzo.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (gl?.isContextLost()) return;
    const vs = gl && compilar(gl, gl.VERTEX_SHADER, VERTICES);
    const fs = gl && compilar(gl, gl.FRAGMENT_SHADER, FRAGMENTOS);
    const prog = gl && vs && fs ? gl.createProgram() : null;
    if (!gl || !vs || !fs || !prog) {
      setSinWebGL(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setSinWebGL(true);
      return;
    }
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aP = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(aP);
    gl.vertexAttribPointer(aP, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u('uRes');
    const uEscala = u('uEscala');
    const uTiempo = u('uTiempo');
    const uScroll = u('uScroll');
    const uClaro = u('uClaro');
    const uMouse = u('uMouse');
    const uOndas = u('uOndas');

    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    let calidad = CALIDAD_MAX;
    let escala = 1; // píxeles del lienzo por píxel CSS
    let anchoCss = 1;
    let altoCss = 1;

    const medir = () => {
      anchoCss = window.innerWidth;
      // En el celular la barra de direcciones aparece y se esconde al
      // deslizar: se toma la altura grande (100lvh) para no rehacer el
      // lienzo con cada vaivén — rehacerlo era un tirón por vez.
      altoCss = Math.max(window.innerHeight, document.documentElement.clientHeight);
      const tope = Math.sqrt(PIXELES_MAX / (anchoCss * altoCss));
      escala = Math.min(calidad * dpr, tope);
      const ancho = Math.max(1, Math.round(anchoCss * escala));
      const alto = Math.max(1, Math.round(altoCss * escala));
      if (canvas.width !== ancho || canvas.height !== alto) {
        canvas.width = ancho;
        canvas.height = alto;
        gl.viewport(0, 0, ancho, alto);
      }
    };
    medir();

    // Sin precisión alta, un reloj que crece sin parar pierde decimales y
    // la animación se volvería a saltos: ahí se reinicia cada 2 minutos.
    const alta = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
    const periodo = alta && alta.precision > 0 ? Infinity : 120;
    const inicio = performance.now();
    const ahora = () => ((performance.now() - inicio) / 1000) % periodo;
    const ondas = new Float32Array(MAX_ONDAS * 4);
    let proxima = 0;
    let mouse = [anchoCss / 2, altoCss * 0.3];
    let ultimaOnda = { x: -999, y: -999, t: -1 };

    // Ondas y mouse se guardan en píxeles CSS (y desde abajo, como WebGL).
    const agregarOnda = (x: number, y: number, fuerza: number) => {
      ondas.set([x, altoCss - y, ahora(), fuerza], proxima * 4);
      proxima = (proxima + 1) % MAX_ONDAS;
    };

    const alMover = (e: PointerEvent) => {
      mouse = [e.clientX, altoCss - e.clientY];
      const t = ahora();
      const lejos = Math.hypot(e.clientX - ultimaOnda.x, e.clientY - ultimaOnda.y);
      if (lejos > 70 && t - ultimaOnda.t > 0.12) {
        agregarOnda(e.clientX, e.clientY, 0.55);
        ultimaOnda = { x: e.clientX, y: e.clientY, t };
      }
    };
    const alTocar = (e: PointerEvent) => agregarOnda(e.clientX, e.clientY, 1.3);

    let claro = esClaro() ? 1 : 0;
    const vigiaTema = new MutationObserver(() => {
      claro = esClaro() ? 1 : 0;
      if (quieto) dibujar(0);
    });
    vigiaTema.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    function dibujar(t: number) {
      gl!.uniform2f(uRes, anchoCss, altoCss);
      gl!.uniform1f(uEscala, escala);
      gl!.uniform1f(uTiempo, t);
      gl!.uniform1f(uScroll, window.scrollY);
      gl!.uniform1f(uClaro, claro);
      gl!.uniform2f(uMouse, mouse[0], mouse[1]);
      gl!.uniform4fv(uOndas, ondas);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    }

    // Calidad que se ajusta sola: cada 45 cuadros mira cuánto tardaron en
    // promedio. Si el aparato no llega a ~48 cuadros por segundo, baja la
    // resolución un 15 %; si va sobrado dos tandas seguidas, la sube un 10 %
    // hasta el máximo. Así un celular potente se ve nítido y uno modesto
    // sigue fluido, sin adivinar por el modelo.
    let raf = 0;
    let ultimo = 0;
    let suma = 0;
    let cuadros = 0;
    let sobrado = 0;
    const ajustar = (promedio: number) => {
      if (promedio > 21 && calidad > CALIDAD_MIN) {
        calidad = Math.max(CALIDAD_MIN, calidad * 0.85);
        sobrado = 0;
        medir();
      } else if (promedio < 17.5 && calidad < CALIDAD_MAX) {
        sobrado += 1;
        if (sobrado >= 2) {
          calidad = Math.min(CALIDAD_MAX, calidad * 1.1);
          sobrado = 0;
          medir();
        }
      } else {
        sobrado = 0;
      }
    };
    const bucle = (ms: number) => {
      raf = requestAnimationFrame(bucle);
      if (document.hidden) {
        ultimo = 0;
        return;
      }
      const dt = ms - ultimo;
      if (ultimo && dt < CUADRO_MINIMO_MS) return;
      // Una pausa larga (pestaña que vuelve, aparato que despierta) no
      // cuenta como lentitud.
      if (ultimo && dt < 250) {
        suma += dt;
        cuadros += 1;
        if (cuadros === 45) {
          ajustar(suma / cuadros);
          suma = 0;
          cuadros = 0;
        }
      }
      ultimo = ms;
      dibujar(ahora());
    };

    // Solo se rehace el lienzo si cambia el ancho (girar el teléfono,
    // achicar la ventana) o la altura de verdad, no por la barra de Chrome.
    let anchoAntes = window.innerWidth;
    const alRedimensionar = () => {
      const cambioAncho = window.innerWidth !== anchoAntes;
      const crecio = window.innerHeight > altoCss;
      if (!esTactil || cambioAncho || crecio) {
        anchoAntes = window.innerWidth;
        medir();
      }
      if (quieto) dibujar(0);
    };
    window.addEventListener('resize', alRedimensionar);

    if (quieto) {
      dibujar(0);
      const alScroll = () => dibujar(0);
      window.addEventListener('scroll', alScroll, { passive: true });
      return () => {
        window.removeEventListener('resize', alRedimensionar);
        window.removeEventListener('scroll', alScroll);
        vigiaTema.disconnect();
        gl.deleteProgram(prog);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        gl.deleteBuffer(buf);
      };
    }

    // Si el sistema quita el contexto, se para todo y se espera a que lo
    // devuelva; preventDefault es lo que le pide al navegador devolverlo.
    function alPerderContexto(e: Event) {
      e.preventDefault();
      cancelAnimationFrame(raf);
    }
    function alRecuperarContexto() {
      setGeneracion((g) => g + 1);
    }
    canvas.addEventListener('webglcontextlost', alPerderContexto);
    canvas.addEventListener('webglcontextrestored', alRecuperarContexto);

    // Sin mouse no hay nada que seguir: las ondas salen solo al tocar.
    if (!esTactil) window.addEventListener('pointermove', alMover, { passive: true });
    window.addEventListener('pointerdown', alTocar, { passive: true });
    raf = requestAnimationFrame(bucle);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', alRedimensionar);
      window.removeEventListener('pointermove', alMover);
      window.removeEventListener('pointerdown', alTocar);
      vigiaTema.disconnect();
      // Soltar lo que se creó en la placa. (No se suelta el contexto: React
      // en desarrollo vuelve a montar sobre el mismo lienzo y lo encontraría
      // perdido.)
      canvas.removeEventListener('webglcontextlost', alPerderContexto);
      canvas.removeEventListener('webglcontextrestored', alRecuperarContexto);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteBuffer(buf);
    };
  }, [generacion]);

  if (sinWebGL) return <div aria-hidden="true" className="agua-respaldo pointer-events-none fixed inset-0 -z-20" />;
  return <canvas key={generacion} ref={lienzo} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 -z-20 h-[100lvh] w-full" />;
}
