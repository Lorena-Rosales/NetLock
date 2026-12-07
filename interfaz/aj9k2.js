'use strict';

const jr9r2 = () => window.pywebview.api;
const jji39 = jytp2 => document.querySelector(jytp2);
const jt9z3 = jbcfe => document.querySelectorAll(jbcfe);
const jw6fb = {
  equipo: null,
  macs: [],
  historial: [],
  registro: [],
  filtro: 'todo',
  receptorActivo: false,
  enviando: false,
  modo: 'mensaje',
  ataque: '0',
  archivo: null,
  macsPropias: new Set()
};
const j3kpf = {
  panel: ['Inicio', 'Resumen de tu actividad y estado del equipo'],
  enviar: ['Enviar', 'Cifra y manda un mensaje o archivo a otro equipo'],
  recibir: ['Recibir', 'Espera y revisa los mensajes o archivos que te manden'],
  macs: ['Equipos autorizados', 'Gestiona los equipos que pueden comunicarse contigo'],
  registro: ['Registro', 'Historial de lo que ha pasado en esta sesión'],
  config: ['Configuración', 'Ajustes generales de NetLock']
};
const jqy9i = {
  emisor: 'Enviar',
  receptor: 'Recibir',
  ambos: 'Enviar y recibir'
};
const jeig9 = [{
  id: 1,
  corto: 'Llave',
  titulo: 'Llave pública del receptor',
  detalle: 'Se la pides al otro equipo',
  icono: 'i-llave'
}, {
  id: 2,
  corto: 'Contenido',
  titulo: 'Tu mensaje o archivo',
  detalle: 'Tal cual lo escribiste',
  icono: 'i-archivo'
}, {
  id: 3,
  corto: 'SHA-384',
  titulo: 'Huella del original',
  detalle: 'SHA-384',
  icono: 'i-hash'
}, {
  id: 4,
  corto: 'Cifrado',
  titulo: 'Cifrado',
  detalle: 'PBKDF2 → Camellia-256 · llave con RSA',
  icono: 'i-candado'
}, {
  id: 5,
  corto: 'SHA-512',
  titulo: 'Huella del cifrado',
  detalle: 'SHA-512',
  icono: 'i-hash'
}, {
  id: 6,
  corto: 'BLAKE2',
  titulo: 'Huella de la llave cifrada',
  detalle: 'BLAKE2b',
  icono: 'i-hash'
}, {
  id: 'firma',
  corto: 'Firma',
  titulo: 'Firma digital',
  detalle: 'RSA-PSS con tu llave privada',
  icono: 'i-sello'
}, {
  id: 7,
  corto: 'Envío',
  titulo: 'Envío y revisión',
  detalle: 'El receptor lo revisa todo',
  icono: 'i-enviar'
}];
const jm9h6 = [{
  id: 'llegada',
  corto: 'Llegada',
  titulo: 'Llega el paquete',
  icono: 'i-paquete'
}, {
  id: 9,
  corto: 'BLAKE2',
  titulo: 'BLAKE2 del password cifrado',
  icono: 'i-hash'
}, {
  id: 11,
  corto: 'SHA-512',
  titulo: 'SHA-512 del mensaje cifrado',
  icono: 'i-hash'
}, {
  id: 'firma',
  corto: 'Firma',
  titulo: 'Firma del emisor',
  icono: 'i-sello'
}, {
  id: 12,
  corto: 'RSA',
  titulo: 'Descifrar password con RSA',
  icono: 'i-llave'
}, {
  id: 10,
  corto: 'Camellia',
  titulo: 'Descifrar mensaje con Camellia',
  icono: 'i-candado'
}, {
  id: 13,
  corto: 'SHA-384',
  titulo: 'SHA-384 del original',
  icono: 'i-hash'
}];
const j7e6u = [{
  kz2cx: 9,
  kpmu6: 'BLAKE2',
  sub: 'la llave cifrada'
}, {
  kz2cx: 11,
  kpmu6: 'SHA-512',
  sub: 'el archivo cifrado'
}, {
  kz2cx: 'firma',
  kpmu6: 'Firma',
  sub: 'quién lo mandó'
}, {
  kz2cx: 12,
  kpmu6: 'RSA',
  sub: 'abrir la llave'
}, {
  kz2cx: 10,
  kpmu6: 'Camellia',
  sub: 'descifrar'
}, {
  kz2cx: 13,
  kpmu6: 'SHA-384',
  sub: 'el original'
}, {
  kz2cx: 'mac',
  kpmu6: 'MAC',
  sub: 'equipo no autorizado',
  rosa: true
}];
function j99wy(j78ss) {
  return String(j78ss ?? '').replace(/[&<>"']/g, jbkvh => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[jbkvh]);
}
function jeav2(jskts) {
  return `<svg><use href="#${jskts}"/></svg>`;
}
function ju7bd(j4d43) {
  if (!j4d43) return '0 B';
  const jmjfm = ['B', 'KB', 'MB', 'GB'];
  let jkr73 = 0;
  let j9bp9 = j4d43;
  while (j9bp9 >= 1024 && jkr73 < jmjfm.length - 1) {
    j9bp9 /= 1024;
    jkr73++;
  }
  return `${j9bp9.toFixed(jkr73 === 0 ? 0 : j9bp9 < 10 ? 2 : 1)} ${jmjfm[jkr73]}`;
}
function jxiu4(jw92d) {
  const juyet = new Date(jw92d);
  const je7m7 = juyet.toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
  const j2wsg = new Date();
  const j6uqm = new Date(j2wsg);
  j6uqm.setDate(j2wsg.getDate() - 1);
  if (juyet.toDateString() === j2wsg.toDateString()) return `Hoy, ${je7m7}`;
  if (juyet.toDateString() === j6uqm.toDateString()) return `Ayer, ${je7m7}`;
  return `${juyet.toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'short'
  })}, ${je7m7}`;
}
function j7jem(jemmt, jxubu) {
  try {
    localStorage.setItem(jemmt, jxubu);
  } catch (jzdcn) {}
}
function j3wvf(juqcf) {
  try {
    return localStorage.getItem(juqcf);
  } catch (jhwkf) {
    return null;
  }
}
function jev5n(jrz4a, jtunu = 'info') {
  const jadgb = {
    ok: 'i-check',
    error: 'i-alerta',
    info: 'i-escudo'
  };
  const j5i4u = document.createElement('div');
  j5i4u.className = `aviso ${jtunu}`;
  j5i4u.innerHTML = `${jeav2(jadgb[jtunu] || 'i-escudo')}<span>${j99wy(jrz4a)}</span>`;
  jji39('#avisos').appendChild(j5i4u);
  setTimeout(() => {
    j5i4u.classList.add('saliendo');
    setTimeout(() => j5i4u.remove(), 260);
  }, jtunu === 'error' ? 5200 : 3400);
}
async function jmq3p(jwjqc) {
  try {
    await navigator.clipboard.writeText(jwjqc);
    jev5n('Copiado al portapapeles', 'ok');
  } catch (jn87f) {
    jev5n('No se pudo copiar', 'error');
  }
}
function jeg8v(jt843, jddr5, jgskp) {
  if (jt843.dataset.confirmando) {
    delete jt843.dataset.confirmando;
    jgskp();
    return;
  }
  const jvzjd = jt843.innerHTML;
  jt843.dataset.confirmando = '1';
  jt843.innerHTML = `${jeav2('i-alerta')}${jddr5}`;
  setTimeout(() => {
    if (jt843.dataset.confirmando) {
      delete jt843.dataset.confirmando;
      jt843.innerHTML = jvzjd;
    }
  }, 3000);
}
function jhhn2(jm783) {
  jt9z3('.menu-item').forEach(jzrcb => jzrcb.classList.toggle('activo', jzrcb.dataset.pagina === jm783));
  jt9z3('.pagina').forEach(jchne => jchne.classList.toggle('activa', jchne.id === `pagina-${jm783}`));
  jji39('#titulo-pagina').textContent = j3kpf[jm783][0];
  jji39('#subtitulo-pagina').textContent = j3kpf[jm783][1];
  jji39('.principal').scrollTop = 0;
  if (jm783 === 'panel') jbv6w();
  if (jm783 === 'recibir') jji39('#insignia-recibir').hidden = true;
  if (jm783 === 'macs') jmecr(true);
  if (jafke.includes(jm783)) j5rfr();
}
function jy3xp(jzw73) {
  document.documentElement.dataset.theme = jzw73;
  j7jem('netlock-modo', jzw73);
  jt9z3('#selector-tema button').forEach(jazd7 => jazd7.classList.toggle('activo', jazd7.dataset.tema === jzw73));
}
function jgxr3(jx39r, jhvva) {
  const jndbe = jw6fb.macs.some(jkqny => jkqny.kwyc4 === jx39r.kwyc4);
  const jhkku = jhvva ? jndbe ? `<span class="estado ok">${jeav2('i-check')}Registrada</span>` : `<button class="boton boton-suave boton-chico" data-registrar-propia="${j99wy(jx39r.kwyc4)}">${jeav2('i-mas')}Registrar</button>` : '';
  return `
    <div class="interfaz">
      <div class="interfaz-icono">${jeav2('i-wifi')}</div>
      <div class="interfaz-datos">
        <div class="interfaz-nombre">${j99wy(jx39r.kpmu6)}</div>
        <div class="interfaz-valores">
          <button class="copiable" data-copiar="${j99wy(jx39r.ip)}"><small>IP</small>${j99wy(jx39r.ip)}${jeav2('i-copiar')}</button>
          <button class="copiable" data-copiar="${j99wy(jx39r.kwyc4)}"><small>MAC</small>${j99wy(jx39r.kwyc4)}${jeav2('i-copiar')}</button>
        </div>
      </div>
      ${jhkku}
    </div>`;
}
function jyqbf() {
  const jkbgh = jw6fb.equipo?.interfaces || [];
  const jdyiq = '<div class="vacio">No hay tarjetas de red conectadas. Conéctate al hotspot o al switch.</div>';
  jji39('#interfaces-panel').innerHTML = jkbgh.map(jiqxn => jgxr3(jiqxn, false)).join('') || jdyiq;
  jji39('#interfaces-recibir').innerHTML = jkbgh.map(j6vrt => jgxr3(j6vrt, false)).join('') || jdyiq;
  jji39('#interfaces-macs').innerHTML = jkbgh.map(jdytw => jgxr3(jdytw, true)).join('') || jdyiq;
}
async function jbmxa() {
  jw6fb.equipo = await jr9r2().nxy94();
  jw6fb.macsPropias = new Set(jw6fb.equipo.interfaces.map(j99t2 => j99t2.kwyc4));
  jji39('#marca-equipo').textContent = jw6fb.equipo.equipo;
  jji39('#config-equipo').textContent = jw6fb.equipo.equipo;
  jji39('#huella-llave').textContent = jw6fb.equipo.kh25f;
  jji39('#huella-llave').dataset.copiar = jw6fb.equipo.kh25f;
  jji39('#equipo-puerto').textContent = jw6fb.equipo.puerto;
  j4njt(jw6fb.equipo.receptor_activo);
  jyqbf();
}
const jafke = ['recibir', 'macs', 'config'];
let j8sar = false;
async function j5rfr() {
  if (j8sar || !jw6fb.equipo) return;
  j8sar = true;
  try {
    const {
      interfaces: j7qcj
    } = await jr9r2().nxy94();
    if (JSON.stringify(j7qcj) === JSON.stringify(jw6fb.equipo.interfaces)) return;
    jw6fb.equipo.interfaces = j7qcj;
    jw6fb.macsPropias = new Set(j7qcj.map(juxid => juxid.kwyc4));
    j5mek();
  } catch (jvqhv) {
    console.error(jvqhv);
  } finally {
    j8sar = false;
  }
}
function jkhsk() {
  return document.querySelector('.pagina.activa')?.id.replace('pagina-', '');
}
function j6r82() {
  const jbck9 = new Date().getHours();
  const ju9bk = jbck9 < 12 ? 'Buenos días' : jbck9 < 19 ? 'Buenas tardes' : 'Buenas noches';
  return jw6fb.equipo ? `${ju9bk}, ${jw6fb.equipo.equipo}` : ju9bk;
}
function jbv6w() {
  jji39('#saludo').textContent = j6r82();
  const ji5tw = jw6fb.historial;
  const j57jw = ji5tw.filter(jjigg => jjigg.rol === 'enviado');
  const j8iqi = ji5tw.filter(jxfg7 => jxfg7.rol === 'recibido');
  const jhdyh = j8iqi.filter(j9b4z => j9b4z.resultado === 'ok').length;
  const jqdch = j8iqi.filter(j4g3p => j4g3p.resultado === 'alterado').length;
  const jvyx3 = j8iqi.filter(jahv7 => jahv7.resultado === 'rechazado').length;
  jji39('#stat-enviados').textContent = j57jw.filter(jvqjv => jvqjv.resultado === 'ok').length;
  jji39('#stat-recibidos').textContent = jhdyh;
  jji39('#stat-alertas').textContent = jqdch + jvyx3;
  jji39('#stat-alertas').closest('.cifra').classList.toggle('hay', jqdch + jvyx3 > 0);
  jyxq7(jhdyh, jqdch + jvyx3);
  jqhgx(j8iqi);
  jfsdm(ji5tw);
}
function jyxq7(jqtmm, jb7um) {
  const jncw7 = jqtmm + jb7um;
  if (!jncw7) {
    jji39('#dona-integridad').innerHTML = '<p class="integridad-frase">Todavía no te han mandado nada.</p>';
    return;
  }
  jji39('#dona-integridad').innerHTML = `
    <p class="integridad-frase"><strong>${jqtmm} de ${jncw7}</strong>llegaron bien</p>
    <div class="barra-doble">
      ${jqtmm ? `<i style="width:${jqtmm / jncw7 * 100}%"></i>` : ''}
      ${jb7um ? `<b style="width:${jb7um / jncw7 * 100}%"></b>` : ''}
    </div>
    <div class="integridad-leyenda"><span>${jqtmm} sin problema</span><span>${jb7um} detenido(s)</span></div>`;
}
function jqhgx(jhffw) {
  const jx2c2 = j7e6u.map(jyz47 => jhffw.filter(jqjac => jyz47.kz2cx === 'mac' ? jqjac.resultado === 'rechazado' : jqjac.resultado === 'alterado' && jqjac.paso_fallo === jyz47.kz2cx).length);
  const jrug4 = Math.max(...jx2c2, 1);
  jji39('#detecciones').innerHTML = j7e6u.map((j5z9c, jnkvs) => `
    <li class="deteccion ${j5z9c.rosa ? 'rosa' : ''} ${jx2c2[jnkvs] ? '' : 'cero'}">
      <div><b>${j5z9c.kpmu6}</b><small>${j5z9c.sub}</small></div>
      <div class="deteccion-pista"><div class="deteccion-relleno" style="width:${jx2c2[jnkvs] / jrug4 * 100}%"></div></div>
      <div class="deteccion-num">${jx2c2[jnkvs]}</div>
    </li>`).join('');
}
function jfsdm(jqwcu) {
  const jyat2 = jqwcu.slice(-5).reverse();
  jji39('#actividad-vacia').hidden = jyat2.length > 0;
  const jqmn5 = {
    alterado: 'Venía alterado',
    rechazado: 'No estaba en tu lista',
    fallo: 'No se entregó'
  };
  jji39('#tabla-actividad').innerHTML = jyat2.map(jkndq => {
    const jhx5n = jkndq.resultado === 'ok';
    const j34nb = jkndq.resultado === 'rechazado' ? 'Intento de conexión' : 'Paquete';
    const j758r = !jkndq.k7auz ? j34nb : jkndq.k7auz === 'archivo' ? `Archivo · ${jkndq.kpmu6}` : 'Mensaje';
    let j6is5 = jkndq.rol === 'enviado' ? `Enviado a ${jkndq.ip}` : `Recibido de ${jkndq.ip}`;
    if (!jhx5n) j6is5 += ` · ${jqmn5[jkndq.resultado] || 'Falló'}`;else if (jkndq.alteraciones) j6is5 += ` · al intento ${jkndq.intentos}`;
    return `
      <li class="mov">
        <span class="mov-icono ${jkndq.rol} ${jhx5n ? '' : 'alerta'}">${jeav2(jkndq.rol === 'enviado' ? 'i-enviar' : 'i-recibir')}</span>
        <div class="mov-texto">
          <b title="${j99wy(j758r)}">${j99wy(j758r)}</b>
          <small title="${j99wy(jkndq.detalle)}">${j99wy(j6is5)}</small>
        </div>
        <div class="mov-lado">
          <span>${j99wy(jxiu4(jkndq.fecha))}</span>
          <span class="mov-marca ${jhx5n ? '' : 'mal'}">${jeav2(jhx5n ? 'i-check' : 'i-x')}</span>
        </div>
      </li>`;
  }).join('');
}
async function jtjk7() {
  jw6fb.historial = await jr9r2().n3bni();
  jbv6w();
}
function jpu3c(jymw5) {
  jw6fb.modo = jymw5;
  jt9z3('#selector-modo button').forEach(j7puc => j7puc.classList.toggle('activo', j7puc.dataset.modo === jymw5));
  jji39('#modo-mensaje').hidden = jymw5 !== 'mensaje';
  jji39('#modo-archivo').hidden = jymw5 !== 'archivo';
}
function jfxcp() {
  const j3wst = new TextEncoder().encode(jji39('#campo-mensaje').value).length;
  jji39('#contador-mensaje').textContent = `${j3wst.toLocaleString('es-MX')} bytes`;
}
async function jt79r() {
  const ju4sa = await jr9r2().n39s5();
  if (!ju4sa) return;
  const j8uhk = 1024 ** 3;
  if (ju4sa.tamano > j8uhk) {
    jev5n('El archivo pesa más de 1 GB, elige uno más chico', 'error');
    return;
  }
  jw6fb.archivo = ju4sa;
  jji39('#archivo-nombre').textContent = ju4sa.kpmu6;
  jji39('#archivo-detalle').textContent = `${ju7bd(ju4sa.tamano)} de 1 GB · clic para cambiarlo`;
  jji39('#medidor-archivo').hidden = false;
  jji39('#medidor-archivo-relleno').style.width = `${Math.max(ju4sa.tamano / j8uhk * 100, 1)}%`;
}
function jrg6s() {
  const jzuw7 = jji39('#campo-password').value;
  let jfqvt = 0;
  if (jzuw7.length >= 8) jfqvt = 1;
  if (jzuw7.length >= 8 && /[a-z]/.test(jzuw7) && /[A-Z]/.test(jzuw7)) jfqvt = 2;
  if (jfqvt === 2 && /\d/.test(jzuw7)) jfqvt = 3;
  if (jfqvt === 3 && jzuw7.length >= 12 && /[^A-Za-z0-9]/.test(jzuw7)) jfqvt = 4;
  const j3am9 = ['No viaja por la red: se convierte en la llave con PBKDF2', 'Débil: mezcla mayúsculas y minúsculas', 'Regular: agrega números', 'Buena: con 12+ caracteres y símbolos sería fuerte', 'Fuerte'];
  jji39('#fuerza').dataset.nivel = jzuw7 ? Math.max(jfqvt, 1) : 0;
  jji39('#fuerza-texto').textContent = jzuw7 && jzuw7.length < 8 ? `Faltan ${8 - jzuw7.length} caracteres` : j3am9[jfqvt];
}
async function jfnek() {
  const j53s8 = jji39('#campo-ip');
  const jm9yx = j53s8.value.trim();
  const jwu9w = jji39('#verificacion');
  if (!jm9yx) {
    j53s8.classList.add('invalida');
    j53s8.focus();
    return null;
  }
  const jxxkn = jji39('#boton-verificar');
  jxxkn.disabled = true;
  jxxkn.innerHTML = `<span class="girando" style="border-color:var(--acento-borde);border-top-color:var(--acento)"></span>Buscando…`;
  try {
    const j5rxb = await jr9r2().ng4v2(jm9yx);
    jwu9w.hidden = false;
    jji39('#ip-ok').hidden = !(j5rxb.ok && j5rxb.autorizada);
    if (!j5rxb.ok) {
      jwu9w.className = 'verificacion error';
      jwu9w.innerHTML = `${jeav2('i-alerta')}<span>${j99wy(j5rxb.k9x4m)}</span>`;
    } else if (!j5rxb.autorizada) {
      jwu9w.className = 'verificacion error';
      jwu9w.innerHTML = `${jeav2('i-x')}<span>MAC <code>${j99wy(j5rxb.kwyc4)}</code> no registrada</span>
        <button class="boton boton-peligro boton-chico" id="boton-ir-registrar">${jeav2('i-mas')}Registrarla</button>`;
      jji39('#boton-ir-registrar').onclick = () => {
        jji39('#campo-mac').value = j5rxb.kwyc4.replace(/:/g, '-');
        jhhn2('macs');
        ju7bj(true);
        jji39('#campo-mac-nombre').focus();
      };
    } else {
      jwu9w.className = 'verificacion ok';
      jwu9w.innerHTML = `${jeav2('i-check')}<span>MAC <code>${j99wy(j5rxb.kwyc4)}</code> autorizada</span>`;
    }
    return j5rxb;
  } finally {
    jxxkn.disabled = false;
    jxxkn.innerHTML = `${jeav2('i-buscar')}Verificar`;
  }
}
async function jbidg() {
  const j3ecc = jji39('#campo-ip').value.trim();
  const jqtkj = jji39('#campo-password').value;
  const jrpec = jji39('#campo-password2').value;
  if (!j3ecc) {
    jji39('#campo-ip').classList.add('invalida');
    jev5n('Escribe la IP del receptor', 'error');
    return;
  }
  if (jw6fb.modo === 'mensaje' && !jji39('#campo-mensaje').value.trim()) {
    jev5n('Escribe el mensaje que quieres enviar', 'error');
    return;
  }
  if (jw6fb.modo === 'archivo' && !jw6fb.archivo) {
    jev5n('Selecciona un archivo', 'error');
    return;
  }
  if (jqtkj.length < 8) {
    jji39('#campo-password').classList.add('invalida');
    jev5n('El password debe tener al menos 8 caracteres', 'error');
    return;
  }
  if (jqtkj !== jrpec) {
    jji39('#campo-password2').classList.add('invalida');
    jev5n('Los passwords no coinciden', 'error');
    return;
  }
  const jarun = jji39('#campo-mensaje').value;
  jdu79.reiniciar({
    ip: j3ecc,
    modo: jw6fb.modo,
    kpmu6: jw6fb.modo === 'archivo' ? jw6fb.archivo.kpmu6 : 'Mensaje de texto',
    kdhap: jw6fb.modo === 'archivo' ? jw6fb.archivo.tamano : new TextEncoder().encode(jarun).length,
    vistaPrevia: jw6fb.modo === 'mensaje' ? jarun.slice(0, 140) : '',
    ataque: jw6fb.ataque,
    inicio: new Date()
  });
  jdu79.intento = 1;
  jji39('#pagina-enviar').dataset.vista = 'proceso';
  jd9pf(true);
  const j94mn = await jr9r2().nvyc9({
    ip: j3ecc,
    modo: jw6fb.modo,
    k9x4m: jarun,
    k6pku: jw6fb.archivo?.k6pku,
    password: jqtkj,
    ataque: jw6fb.ataque
  });
  if (!j94mn.ok) {
    jd9pf(false);
    jev5n(j94mn.k9x4m, 'error');
    jji39('#pagina-enviar').dataset.vista = 'formulario';
  }
}
function jd9pf(jdzgx) {
  jw6fb.enviando = jdzgx;
  const jd7d2 = jji39('#boton-enviar');
  jd7d2.disabled = jdzgx;
  jd7d2.innerHTML = jdzgx ? '<span class="girando"></span><span>Cifrando y enviando…</span>' : `${jeav2('i-enviar')}<span>Cifrar y enviar</span>`;
  const jwm9z = jji39('#insignia-enviar');
  jwm9z.hidden = !jdzgx;
  jwm9z.classList.toggle('ocupado', jdzgx);
}
function jbhh2() {
  jji39('#mini-pasos').innerHTML = jeig9.map(jf8jh => `
    <li><span class="mp-icono">${jeav2(jf8jh.icono)}</span><div><b>${j99wy(jf8jh.titulo)}</b><small>${j99wy(jf8jh.detalle)}</small></div></li>`).join('');
}
function j87yw(j4gn2) {
  if (j4gn2) {
    jji39('#campo-mensaje').value = '';
    jfxcp();
  }
  jji39('#pagina-enviar').dataset.vista = 'formulario';
}
const jytpn = {
  normal: 2300,
  corto: 1500,
  largo: 3600
};
const j29mc = 900;
const jt4fs = {
  lento: 1.7,
  normal: 1,
  rapido: 0.45
};
const jssgk = {
  velocidad: jt4fs[j3wvf('netlock-velocidad')] ? j3wvf('netlock-velocidad') : 'normal',
  pasoAPaso: j3wvf('netlock-paso-a-paso') === '1'
};
class jxhrv {
  constructor(jetxu, jt8wf) {
    this.raiz = jetxu;
    this.pasos = jt8wf.pasos;
    this.htmlEscena = jt8wf.htmlEscena;
    this.cabeza = jt8wf.cabeza;
    this.vacio = jt8wf.vacio;
    this.sinTrabajo = jt8wf.sinTrabajo || [];
    this.reiniciar(null);
    this.el('anterior').addEventListener('click', () => this.ir(this.actual - 1));
    this.el('siguiente').addEventListener('click', () => this.ir(this.actual + 1));
    this.el('modo').addEventListener('click', () => this.seguirEnVivo());
    this.el('pasador').addEventListener('click', jjmq5 => {
      const jedh6 = jjmq5.target.closest('[data-escena]');
      if (jedh6 && jedh6.dataset.escena !== '') this.ir(Number(jedh6.dataset.escena));
    });
  }
  el(j672f) {
    return this.raiz.querySelector(`[data-p="${j672f}"]`);
  }
  reiniciar(jpw94) {
    this.contexto = jpw94;
    this.escenas = [];
    this.actual = -1;
    this.visto = -1;
    this.desde = 0;
    this.enVivo = true;
    this.firmaDibujada = '';
    if (this.vacio) this.el('escenario').innerHTML = this.vacio();else this.el('escenario').innerHTML = `<div class="escena"><div class="escena-dibujo"><span class="girando grande"></span></div>
      <div class="escena-texto"><span class="escena-etiqueta">Empezando</span><h2>Preparando…</h2></div></div>`;
    this.dibujarPasador();
    this.dibujarPie();
  }
  guardar(j49u6) {
    const jjzvz = this.escenas.find(jiazu => jiazu.clave === j49u6.clave);
    if (jjzvz) Object.assign(jjzvz, j49u6);else this.escenas.push(j49u6);
    if (this.actual === -1) this.mostrar(0);
  }
  completar(jnd46, jpb4y) {
    const jhm6k = this.escenas.find(jynzc => jynzc.clave === jnd46);
    if (jhm6k) Object.assign(jhm6k, jpb4y);
  }
  get escena() {
    return this.escenas[this.actual];
  }
  esFinal(jzwx2) {
    return jzwx2 && (jzwx2.k7auz === 'fin' || jzwx2.k7auz === 'rechazo');
  }
  duracion(j6huf) {
    let jkibq = jytpn.normal;
    if (j6huf.k7auz === 'ataque' || j6huf.k7auz === 'reenvio') jkibq = jytpn.largo;else if (this.sinTrabajo.includes(j6huf.kz2cx)) jkibq = jytpn.corto;
    return jkibq * jt4fs[jssgk.velocidad];
  }
  mostrar(jy7qp) {
    this.actual = jy7qp;
    this.desde = Date.now();
    if (this.enVivo) this.visto = Math.max(this.visto, jy7qp);
    this.firmaDibujada = '';
    this.dibujar();
  }
  avanzar() {
    if (this.actual < 0) return;
    const jdhpa = this.escena;
    const jr4jf = this.actual < this.escenas.length - 1;
    if (this.enVivo && jr4jf && !jssgk.pasoAPaso && jdhpa.kvtdj !== 'activo' && Date.now() - this.desde >= this.duracion(jdhpa)) {
      this.mostrar(this.actual + 1);
      return;
    }
    this.dibujar();
  }
  ir(jasus) {
    if (jasus < 0 || jasus >= this.escenas.length) return;
    if (!(this.enVivo && jasus === this.actual + 1)) this.enVivo = false;
    this.mostrar(jasus);
  }
  seguirEnVivo() {
    if (this.enVivo) return;
    this.enVivo = true;
    this.mostrar(Math.max(this.visto, 0));
    this.desde = Date.now() - j29mc;
  }
  repetir(jcajd) {
    const jrhp8 = this.escenas.findIndex(j5uds => j5uds.grupo === jcajd);
    if (jrhp8 < 0) return;
    this.enVivo = true;
    this.visto = jrhp8;
    this.mostrar(jrhp8);
  }
  trabajando(jc2mu) {
    if (jc2mu.k7auz !== 'paso') return false;
    if (jc2mu.kvtdj === 'activo') return true;
    const jvh3c = j29mc * Math.min(jt4fs[jssgk.velocidad], 1.3);
    return this.enVivo && !this.sinTrabajo.includes(jc2mu.kz2cx) && Date.now() - this.desde < jvh3c;
  }
  dibujar() {
    const j5ibm = this.escena;
    if (!j5ibm) return;
    const je4ka = this.trabajando(j5ibm);
    const ju3c9 = [j5ibm.clave, j5ibm.kvtdj, j5ibm.valor, j5ibm.calculado, je4ka].join('|');
    const jgbkh = `${ju3c9}|${this.enVivo}|${this.escenas.length}|${jssgk.pasoAPaso}|${this.visto}`;
    if (jgbkh !== this.firmaDibujada) {
      if (!this.firmaDibujada.startsWith(`${ju3c9}|`)) this.el('escenario').innerHTML = this.htmlEscena(j5ibm, je4ka, this);
      this.firmaDibujada = jgbkh;
      this.dibujarPasador();
      this.dibujarPie();
    }
    this.dibujarProgreso(j5ibm);
  }
  dibujarProgreso(jy67x) {
    const jkc6u = this.el('escenario').querySelector('[data-progreso]');
    if (!jkc6u || jy67x.kdhap === undefined) return;
    const jt3x7 = jkc6u.querySelector('i');
    if (jy67x.total) {
      const jpvd7 = Math.min(100, jy67x.kdhap / jy67x.total * 100);
      jt3x7.style.width = `${jpvd7}%`;
      jkc6u.querySelector('span').textContent = `${ju7bd(jy67x.kdhap)} de ${ju7bd(jy67x.total)} · ${Math.round(jpvd7)} %`;
    } else {
      const j7t3g = jy67x.kvtdj === 'ok';
      jkc6u.classList.toggle('sin-total', !j7t3g);
      jt3x7.style.width = j7t3g ? '100%' : '';
      jkc6u.querySelector('span').textContent = `${ju7bd(jy67x.kdhap)} recibidos`;
    }
  }
  estadoMostrado(jkzjx) {
    const jsdyf = {};
    const jw5ct = Math.max(this.visto, this.actual);
    this.escenas.forEach((j5utd, jtsnx) => {
      if (j5utd.k7auz !== 'paso' || j5utd.grupo !== jkzjx || jtsnx > jw5ct) return;
      jsdyf[j5utd.kz2cx] = {
        indice: jtsnx,
        kvtdj: jtsnx === this.actual && this.trabajando(j5utd) ? 'activo' : j5utd.kvtdj
      };
    });
    return jsdyf;
  }
  dibujarPasador() {
    const jxrq3 = this.escena;
    const jx9ch = jxrq3 ? jxrq3.grupo : null;
    const j2b6a = jxrq3 ? this.estadoMostrado(jx9ch) : {};
    const j53h7 = this.pasos.filter(jbcbm => j2b6a[jbcbm.id]?.kvtdj === 'ok').length;
    this.el('pasador').innerHTML = this.pasos.map(j55y7 => {
      const jmmnn = j2b6a[j55y7.id];
      const jrjez = jmmnn ? jmmnn.kvtdj : 'pendiente';
      const j2sz3 = jxrq3 && jxrq3.k7auz === 'paso' && jxrq3.kz2cx === j55y7.id ? 'viendo' : '';
      const jb9ra = jrjez === 'ok' ? 'i-check' : jrjez === 'error' ? 'i-x' : j55y7.icono;
      return `
        <li class="${jrjez} ${j2sz3}">
          <button data-escena="${jmmnn ? jmmnn.indice : ''}" ${jmmnn ? '' : 'disabled'} title="${j99wy(j55y7.titulo)}">
            <span class="pp-icono">${jeav2(jb9ra)}</span>${j99wy(j55y7.corto)}
          </button>
        </li>`;
    }).join('');
    const jhsdm = this.esFinal(jxrq3) && jxrq3.ok !== false;
    this.el('avance').style.width = `${jhsdm ? 100 : j53h7 / this.pasos.length * 100}%`;
    if (jxrq3) this.cabeza(jxrq3, this);
  }
  dibujarPie() {
    this.el('anterior').disabled = this.actual <= 0;
    this.el('siguiente').disabled = this.actual >= this.escenas.length - 1;
    const jp4hi = this.el('modo');
    const jm927 = this.esFinal(this.escena) && this.actual === this.escenas.length - 1;
    if (this.actual < 0) {
      jp4hi.className = 'proceso-modo';
      jp4hi.innerHTML = '<span class="punto"></span>Esperando';
    } else if (jm927) {
      jp4hi.className = 'proceso-modo';
      jp4hi.innerHTML = 'Puedes revisar cualquier paso';
    } else if (this.enVivo) {
      jp4hi.className = 'proceso-modo vivo';
      jp4hi.innerHTML = jssgk.pasoAPaso ? '<span class="punto"></span>Paso a paso · usa Siguiente o →' : '<span class="punto"></span>En vivo';
    } else {
      const jmn9x = this.esFinal(this.escenas[this.visto]);
      jp4hi.className = 'proceso-modo boton-vivo';
      jp4hi.innerHTML = jmn9x ? `${jeav2('i-adelantar')}Ver resultado` : `${jeav2('i-play')}Seguir en vivo`;
    }
  }
}
function j38vn() {
  jt9z3('[data-control="velocidad"] button').forEach(j4xnz => j4xnz.classList.toggle('activo', j4xnz.dataset.vel === jssgk.velocidad));
  jt9z3('[data-control="paso-a-paso"]').forEach(jffty => jffty.classList.toggle('activo', jssgk.pasoAPaso));
  [jdu79, j338f].forEach(jbupj => jbupj.dibujarPie());
}
function jcnik(jjxnm, j43dx, j7b37, jueas = '') {
  if (j7b37 || !j43dx) {
    return `<div class="hash-caja esperando"><small>${j99wy(jjxnm)}</small><span></span><span style="width:80%"></span><span style="width:55%"></span></div>`;
  }
  return `<button class="hash-caja ${jueas}" data-copiar="${j99wy(j43dx)}" title="Clic para copiar">
    <small>${j99wy(jjxnm)}<em>${j43dx.length} caracteres</em></small><span class="letras">${j99wy(j43dx)}</span></button>`;
}
function jmu8k(jf2jf, jwx9h, jannm) {
  if (jannm || !jwx9h) {
    return `<div class="comparar">
      ${jcnik('Venía en el paquete', jf2jf, !jf2jf)}
      <div class="comparar-signo">${jeav2('i-buscar')}</div>
      ${jcnik('Calculada aquí con lo que llegó', null, true)}</div>`;
  }
  const j3pji = jf2jf === jwx9h;
  let jqbce = 0;
  while (jqbce < jwx9h.length && jwx9h[jqbce] === jf2jf[jqbce]) jqbce++;
  const ju8s3 = j3pji ? j99wy(jwx9h) : `${j99wy(jwx9h.slice(0, jqbce))}<mark>${j99wy(jwx9h.slice(jqbce))}</mark>`;
  return `<div class="comparar ${j3pji ? 'iguales' : 'distintas'}">
    ${jcnik('Venía en el paquete', jf2jf, false)}
    <div class="comparar-signo">${jeav2(j3pji ? 'i-check' : 'i-x')}<span>${j3pji ? 'Coinciden' : 'No coinciden'}</span></div>
    <button class="hash-caja ${j3pji ? 'bien' : 'mal'}" data-copiar="${j99wy(jwx9h)}" title="Clic para copiar">
      <small>Calculada aquí con lo que llegó<em>${jwx9h.length} caracteres</em></small><span class="letras">${ju8s3}</span></button>
  </div>`;
}
function jpher(jpyf7, jvb6k, je6jx, jpagr = '') {
  return `<div class="nodo"><div class="nodo-caja ${jpagr}">${jeav2(jpyf7)}</div><b>${j99wy(jvb6k)}</b>${je6jx ? `<span>${j99wy(je6jx)}</span>` : ''}</div>`;
}
function jsthq(jiy7b, jjbem) {
  return `<div class="via ${jiy7b}"><span class="via-ficha">${jeav2(jjbem)}</span></div>`;
}
function j4u2m(j4phd, jdrsc, j9jqt) {
  return `<div class="fila-dibujo ${j9jqt ? 'trabajando' : ''}" style="width:auto;gap:8px">
    <span class="flechita">${jeav2('i-flecha-der')}</span>
    <span class="maquina">${j99wy(j4phd)}${jdrsc ? `<small>${j99wy(jdrsc)}</small>` : ''}</span>
    <span class="flechita">${jeav2('i-flecha-der')}</span></div>`;
}
function j8qs2(j53s7, jr5i3, j8jzy, j5jx3, jgw2g = 'i-archivo') {
  return `<div class="ficha-doc ${j8jzy ? 'cifrada' : ''} ${j5jx3 ? 'chica' : ''}">
    <span class="zona-icono">${jeav2(j8jzy ? 'i-archivo-candado' : jgw2g)}</span><div><b>${j99wy(j53s7)}</b><small>${j99wy(jr5i3)}</small></div></div>`;
}
function jvcga() {
  return '<div class="barra-progreso" data-progreso><i></i><span>Calculando…</span></div>';
}
function jczqr({
  mal: jttun,
  alarma: jc42e,
  dibujo: jaqkm,
  etiquetaIcono: j4jx4,
  etiqueta: jjfjv,
  titulo: jkgbq,
  texto: j73pt,
  estadoHtml: jhcwe = '',
  dato: j9btg,
  extra: jf6zs = ''
}) {
  return `
    <div class="escena ${jttun ? 'mal' : ''}">
      <div class="escena-dibujo ${jc42e ? 'alarma' : ''}">${jaqkm}</div>
      <div class="escena-texto">
        <span class="escena-etiqueta">${jeav2(j4jx4)}${j99wy(jjfjv)}</span>
        <h2>${j99wy(jkgbq)}</h2>
        <p>${j73pt}</p>
        ${jhcwe}
        ${j9btg ? `<div class="escena-dato">${jeav2('i-registro')}<span>${j99wy(j9btg)}</span></div>` : ''}
        ${jf6zs}
      </div>
    </div>`;
}
function j6khs(j2bse, jdif5) {
  if (j2bse) return '<div class="escena-estado"><span class="girando"></span>Trabajando…</div>';
  return jdif5 ? `<div class="escena-estado">${jeav2('i-x')}Falló</div>` : `<div class="escena-estado">${jeav2('i-check')}Listo</div>`;
}
function jp94e(j33ri, jdksv, jchdx) {
  const jr5w3 = jchdx.contexto;
  const jivab = j33ri.kvtdj === 'error';
  const jgan9 = jr5w3.modo === 'archivo' ? 'el archivo' : 'el mensaje';
  const jvib8 = jr5w3.modo === 'archivo' ? 'i-archivo' : 'i-mensaje';
  const jsjxa = {
    1: {
      titulo: jdksv ? 'Pidiéndole su llave pública al receptor' : jivab ? 'No se pudo obtener su llave' : 'Ya tienes la llave pública del receptor',
      texto: 'Antes de mandar nada, le pides al otro equipo su llave pública RSA-2048. Con ella vas a encerrar la llave del cifrado para que solo él la pueda abrir. Se pide otra vez en cada intento.',
      dibujo: `
        <div class="fila-dibujo">
          ${jpher('i-laptop', 'Tu equipo', '', 'verde')}
          ${jsthq(jdksv ? 'vuelta' : jivab ? 'roja' : 'hecha', jivab ? 'i-x' : 'i-llave')}
          ${jpher('i-monitor', 'Receptor', jr5w3.ip, jivab ? 'rojo' : '')}
        </div>
        ${!jivab || j33ri.valor ? jcnik(j33ri.texto.includes('PRIMERA') ? 'Huella de su llave · primera vez, compárala' : 'Huella de su llave', j33ri.valor, jdksv) : ''}`
    },
    2: {
      titulo: 'Esto es lo que vas a mandar',
      texto: `Por ahora ${jgan9} está tal cual, sin cifrar, y solo existe en tu equipo. Lo que viaje por la red ya no se va a poder leer.`,
      dibujo: `${j8qs2(jr5w3.kpmu6, ju7bd(jr5w3.kdhap), false, false, jvib8)}
        ${jr5w3.vistaPrevia ? `<div class="burbuja-texto" style="max-width:340px">${j99wy(jr5w3.vistaPrevia)}${jr5w3.vistaPrevia.length >= 140 ? '…' : ''}</div>` : ''}`
    },
    3: {
      titulo: jdksv ? 'Sacando la huella del original…' : 'Huella del original lista',
      texto: 'SHA-384 lee todo el contenido, junto con el nombre y el tipo, y saca una huella de 96 caracteres. Si cambiara una sola letra, la huella sería completamente distinta. El receptor la recalcula al final para confirmar que llegó igual.',
      dibujo: `
        <div class="fila-dibujo">${j8qs2(jr5w3.kpmu6, 'original', false, true, jvib8)}${j4u2m('SHA-384', '', jdksv)}${jpher('i-hash', '', '', jdksv ? '' : 'solido')}</div>
        ${jcnik('SHA-384 del original', j33ri.valor, jdksv)}`
    },
    4: {
      titulo: jdksv ? 'Cifrando…' : 'Ya va cifrado',
      texto: 'Tu contraseña pasa 200,000 veces por PBKDF2 y se vuelve una llave de 256 bits. Con ella, Camellia revuelve el contenido. Después esa llave se encierra con la llave pública del receptor (RSA): solo su llave privada la puede abrir.',
      dibujo: `
        <div class="dos-filas">
          <span class="etiqueta-fila">1. Tu contraseña se vuelve llave</span>
          <div class="fila-dibujo">${jpher('i-candado', '••••••••', '')}${j4u2m('PBKDF2', '200,000 vueltas', jdksv)}${jpher('i-llave', 'Llave', '256 bits', 'verde')}</div>
          <span class="etiqueta-fila">2. Se cifra el contenido y se encierra la llave</span>
          <div class="fila-dibujo">${j8qs2(jr5w3.kpmu6, 'original', false, true, jvib8)}${j4u2m('Camellia-256', '', jdksv)}${j8qs2('Cifrado', jdksv ? '…' : 'ilegible', !jdksv, true)}</div>
          <div class="fila-dibujo">${jpher('i-llave', 'Llave', '')}${j4u2m('RSA-2048', 'llave del receptor', jdksv)}${jpher('i-candado', 'Llave cifrada', '', jdksv ? '' : 'solido')}</div>
        </div>`
    },
    5: {
      titulo: jdksv ? 'Sacando la huella del cifrado…' : 'Huella del cifrado lista',
      texto: 'Ahora la huella es del contenido YA cifrado. Si alguien en la red le cambia un solo bit, el receptor lo nota en su paso 11, antes de intentar abrirlo.',
      dibujo: `
        <div class="fila-dibujo">${j8qs2('Cifrado', 'Camellia-256', true, true)}${j4u2m('SHA-512', '', jdksv)}${jpher('i-hash', '', '', jdksv ? '' : 'solido')}</div>
        ${jcnik('SHA-512 del cifrado', j33ri.valor, jdksv)}`
    },
    6: {
      titulo: jdksv ? 'Sacando la huella de la llave cifrada…' : 'Huella de la llave cifrada lista',
      texto: 'La llave cifrada con RSA también lleva su propia huella. Es lo primero que revisa el receptor (paso 9): si alguien la tocó, ni siquiera intenta abrirla.',
      dibujo: `
        <div class="fila-dibujo">${jpher('i-candado', 'Llave cifrada', 'RSA', 'verde')}${j4u2m('BLAKE2b', '', jdksv)}${jpher('i-hash', '', '', jdksv ? '' : 'solido')}</div>
        ${jcnik('BLAKE2 de la llave cifrada', j33ri.valor, jdksv)}`
    },
    firma: {
      titulo: jdksv ? 'Firmando el encabezado…' : 'Encabezado firmado con tu llave privada',
      texto: 'Todo se junta en un encabezado y se firma con la llave privada de tu equipo (RSA-PSS). Así el receptor sabe que lo mandaste tú, que nadie cambió nada y que no es un paquete viejo repetido.',
      dibujo: `
        <ul class="encabezado-lista">
          <small>Encabezado del paquete</small>
          <li><code>meta_cifrada</code><b>nombre y tipo, cifrados</b></li>
          <li><code>password_cifrado</code><b>llave cifrada con RSA</b></li>
          <li><code>hash_sha384 · sha512 · blake2</code><b>las 3 huellas</b></li>
          <li class="nueva"><code>llave_publica_emisor</code><b>tu llave pública</b></li>
          <li class="nueva"><code>fecha · id</code><b>para que no se repita</b></li>
          ${jdksv ? '' : `<span class="sello">${jeav2('i-sello')}</span>`}
        </ul>`
    },
    7: {
      titulo: jdksv ? `Viajando hacia ${jr5w3.ip}…` : jivab ? 'El receptor encontró algo raro' : 'El receptor lo revisó y lo aceptó',
      texto: 'Por la red solo viaja lo cifrado y el encabezado firmado. El receptor revisa en orden: BLAKE2 → SHA-512 → firma → abre la llave con RSA → descifra con Camellia → SHA-384. Si algo no cuadra, lo borra sin abrirlo y te pide repetir.',
      dibujo: `
        <div class="fila-dibujo">
          ${jpher('i-laptop', 'Tu equipo', '', 'verde')}
          ${jsthq(jdksv ? 'ida' : jivab ? 'roja' : 'hecha', jivab ? 'i-alerta' : jdksv ? 'i-paquete' : 'i-check')}
          ${jpher('i-monitor', 'Receptor', jr5w3.ip, jdksv ? '' : jivab ? 'rojo' : 'solido')}
        </div>
        ${jvcga()}`
    }
  };
  return jsjxa[j33ri.kz2cx];
}
function jwiwq(jgubk, jrbk4, j4vps) {
  if (jgubk.k7auz === 'ataque') return jcggt(jgubk);
  if (jgubk.k7auz === 'reenvio') return j4zsu(jgubk);
  if (jgubk.k7auz === 'fin') return jafey(jgubk, j4vps);
  const jkrab = jeig9.find(j833x => j833x.id === jgubk.kz2cx);
  const jz83k = jp94e(jgubk, jrbk4, j4vps);
  const jc7g3 = jgubk.kvtdj === 'error' && !jrbk4;
  return jczqr({
    mal: jc7g3,
    alarma: jc7g3,
    dibujo: jz83k.dibujo,
    etiquetaIcono: jkrab.icono,
    etiqueta: `Paso ${jeig9.indexOf(jkrab) + 1} de ${jeig9.length} · ${jkrab.corto}`,
    titulo: jz83k.titulo,
    texto: j99wy(jz83k.texto),
    estadoHtml: j6khs(jrbk4, jc7g3),
    dato: jrbk4 ? '' : jgubk.texto
  });
}
function jcggt(jju5x) {
  const jvgwa = {
    1: ['Alguien cambió 1 bit de la llave cifrada', 'Simulamos a un atacante en la red que voltea un solo bit de la llave cifrada. BLAKE2 lo debería detectar en el paso 9 del receptor.'],
    2: ['Alguien cambió 1 bit del mensaje cifrado', 'Simulamos a un atacante que voltea un solo bit del contenido cifrado. SHA-512 lo debería detectar en el paso 11 del receptor.'],
    3: ['Alguien cambió el mensaje y rehízo el SHA-512', 'El atacante voltea un bit y recalcula el SHA-512 para disimular. Pero no tiene tu llave privada, así que no puede rehacer la firma: la firma lo delata.']
  }[jju5x.ataque] || ['Ataque simulado', jju5x.texto];
  return jczqr({
    mal: true,
    alarma: true,
    dibujo: `
      <div class="fila-dibujo">
        ${jpher('i-laptop', 'Tu equipo', '', 'verde')}
        ${jsthq('roja ida', 'i-rayo')}
        ${jpher('i-alerta', 'Atacante', 'en la red', 'rojo')}
      </div>
      <div class="bits"><span>0</span><span>1</span><span>1</span><span>0</span><span class="volteado">1</span><span>0</span><span>0</span><span>1</span></div>
      <span class="bits-nota">Un bit volteado</span>`,
    etiquetaIcono: 'i-alerta',
    etiqueta: 'Ataque simulado · solo en el intento 1',
    titulo: jvgwa[0],
    texto: j99wy(jvgwa[1]),
    dato: jju5x.texto
  });
}
function j4zsu(j5uei) {
  return jczqr({
    mal: true,
    alarma: true,
    dibujo: `<div class="grande-icono rojo">${jeav2('i-repetir')}</div>`,
    etiquetaIcono: 'i-escudo',
    etiqueta: 'El receptor se defendió',
    titulo: 'Lo detectó, lo borró y pidió repetir',
    texto: 'El receptor no abrió nada: borró lo que le llegó y te pidió mandarlo otra vez. Tu equipo empieza de nuevo desde el paso 1. Hay hasta 3 intentos.',
    dato: j5uei.texto
  });
}
function jafey(j6c2e, j3tvg) {
  const jrudk = j3tvg.contexto;
  const j9g2p = jfbey => j3tvg.escenas.filter(jfn4t => jfn4t.k7auz === 'paso' && jfn4t.kz2cx === jfbey && jfn4t.grupo === j6c2e.grupo).pop()?.valor;
  const jf6se = j4khw => j4khw ? `${j4khw.slice(0, 10)}…${j4khw.slice(-6)}` : '—';
  const jtcsq = [['Llave del receptor', j9g2p(1)], ['SHA-384 del original', j9g2p(3)], ['SHA-512 del cifrado', j9g2p(5)], ['BLAKE2 de la llave cifrada', j9g2p(6)], ['Firmado con tu llave', j9g2p('firma')]];
  const jdkdq = j6c2e.ok ? `<ul class="resumen">${jtcsq.map(([jpx4z, jxx2p]) => `<li>${jeav2('i-check')}<span>${jpx4z}</span><code>${j99wy(jf6se(jxx2p))}</code></li>`).join('')}
        ${j6c2e.alteraciones ? `<li class="mal">${jeav2('i-alerta')}<span>Se detectaron ${j6c2e.alteraciones} alteración(es) y se recuperó en el intento ${j6c2e.intentos}</span></li>` : ''}</ul>` : '';
  return jczqr({
    mal: !j6c2e.ok,
    alarma: !j6c2e.ok,
    dibujo: `<div class="grande-icono ${j6c2e.ok ? '' : 'rojo'}">${jeav2(j6c2e.ok ? 'i-check' : 'i-x')}</div>`,
    etiquetaIcono: j6c2e.ok ? 'i-escudo-check' : 'i-alerta',
    etiqueta: j6c2e.ok ? 'Terminado' : 'No se entregó',
    titulo: j6c2e.ok ? 'Entregado íntegro' : 'No se pudo entregar',
    texto: j6c2e.ok ? `El receptor comprobó las huellas y la firma, y ya tiene ${jrudk.modo === 'archivo' ? `el archivo ${j99wy(jrudk.kpmu6)}` : 'tu mensaje'}.` : j99wy(j6c2e.texto),
    extra: `${jdkdq}
      <div class="escena-botones">
        <button class="boton boton-principal" data-accion="otro">${jeav2(j6c2e.ok ? 'i-enviar' : 'i-editar')}${j6c2e.ok ? 'Enviar otra cosa' : 'Volver al formulario'}</button>
        <button class="boton boton-fantasma" data-accion="reporte">${jeav2('i-registro')}Guardar reporte</button>
        <button class="boton boton-fantasma" data-accion="repetir">${jeav2('i-repetir')}Ver otra vez</button>
      </div>`
  });
}
function jvhhj(jrv3j, jt8xk) {
  const j23wm = jt8xk.contexto;
  if (!j23wm) return;
  const j7mbx = jrv3j.k7auz === 'fin';
  jt8xk.el('titulo').textContent = j23wm.modo === 'archivo' ? j23wm.kpmu6 : 'Mensaje de texto';
  jt8xk.el('icono').innerHTML = jeav2(j23wm.modo === 'archivo' ? 'i-archivo' : 'i-mensaje');
  jt8xk.el('sub').textContent = `Para ${j23wm.ip} · ${ju7bd(j23wm.kdhap)} · intento ${jrv3j.grupo} de 3`;
  jt8xk.raiz.querySelectorAll('[data-p="intentos"] i').forEach((j7bwd, jdtg2) => {
    const jrc4i = jdtg2 + 1;
    j7bwd.className = jrc4i < jrv3j.grupo ? 'fallido' : jrc4i === jrv3j.grupo ? j7mbx ? jrv3j.ok ? 'exito' : 'fallido' : 'actual' : '';
  });
}
const jdu79 = new jxhrv(jji39('#proceso-envio'), {
  pasos: jeig9,
  htmlEscena: jwiwq,
  cabeza: jvhhj,
  sinTrabajo: [2]
});
function jgvfj(jxzeg) {
  if (!jdu79.contexto) return;
  const jvj4a = jdu79.intento;
  if (jxzeg.evento === 'intento') {
    jdu79.intento = jxzeg.intento;
  } else if (jxzeg.evento === 'paso') {
    jdu79.guardar({
      clave: `${jvj4a}-${jxzeg.kz2cx}`,
      k7auz: 'paso',
      grupo: jvj4a,
      kz2cx: jxzeg.kz2cx,
      kvtdj: jxzeg.kvtdj,
      texto: jxzeg.texto,
      valor: jxzeg.valor
    });
  } else if (jxzeg.evento === 'progreso') {
    jdu79.completar(`${jvj4a}-7`, {
      kdhap: jxzeg.kdhap,
      total: jxzeg.total
    });
  } else if (jxzeg.evento === 'ataque') {
    jdu79.guardar({
      clave: `${jvj4a}-ataque`,
      k7auz: 'ataque',
      grupo: jvj4a,
      ataque: jxzeg.ataque,
      texto: jxzeg.texto
    });
  } else if (jxzeg.evento === 'reenvio') {
    jdu79.guardar({
      clave: `${jvj4a}-reenvio`,
      k7auz: 'reenvio',
      grupo: jvj4a,
      texto: jxzeg.texto
    });
  } else if (jxzeg.evento === 'fin') {
    jd9pf(false);
    jdu79.contexto.fin = new Date();
    jdu79.guardar({
      clave: 'fin',
      k7auz: 'fin',
      grupo: jxzeg.intentos || jvj4a,
      ok: jxzeg.ok,
      texto: jxzeg.texto,
      intentos: jxzeg.intentos,
      alteraciones: jxzeg.alteraciones
    });
    if (jxzeg.ok) {
      jji39('#campo-password').value = '';
      jji39('#campo-password2').value = '';
      jrg6s();
    }
    jev5n(jxzeg.ok ? 'Entregado íntegro' : jxzeg.texto, jxzeg.ok ? 'ok' : 'error');
    jtjk7();
  }
}
function jk6xn() {
  return `
    <div class="escena">
      <div class="escena-dibujo">
        <div class="radar ${jw6fb.receptorActivo ? 'activo' : ''} radar-grande"><div class="radar-centro">${jeav2('i-wifi')}</div></div>
      </div>
      <div class="escena-texto">
        <span class="escena-etiqueta">${jeav2('i-escudo-check')}Proceso de verificación</span>
        <h2>${jw6fb.receptorActivo ? 'Esperando a que te manden algo' : 'Inicia el receptor para recibir'}</h2>
        <p>Cuando llegue un paquete, aquí vas a ver cada revisión mientras pasa: primero las huellas (BLAKE2 y SHA-512),
        luego la firma del emisor, después se abre la llave con RSA, se descifra con Camellia y al final se compara el SHA-384.
        Si algo no cuadra, se detiene ahí y se borra sin abrirlo.</p>
      </div>
    </div>`;
}
function jmb3i(jrst4, jt7ba, jgja4) {
  const j6exq = jgja4.paquetes[jrst4.grupo] || {};
  const j7chg = jrst4.kvtdj === 'error';
  const jqkve = () => jmu8k(jrst4.esperado, jrst4.calculado, jt7ba);
  const j6yez = {
    llegada: {
      titulo: jt7ba ? `Llegando de ${j6exq.ip}…` : 'Llegó un paquete cifrado',
      texto: 'Su MAC está en tu lista, así que se aceptó la conexión. El paquete se guarda tal cual, todavía cifrado: nada se abre hasta pasar todas las revisiones.',
      dibujo: `
        <div class="fila-dibujo">
          ${jpher('i-monitor', 'Emisor', j6exq.ip)}
          ${jsthq(jt7ba ? 'ida' : 'hecha', jt7ba ? 'i-paquete' : 'i-check')}
          ${jpher('i-laptop', 'Tu equipo', '', 'verde')}
        </div>
        ${jvcga()}`
    },
    9: {
      titulo: jt7ba ? 'Comparando la huella de la llave cifrada…' : j7chg ? 'La llave cifrada fue alterada' : 'La llave cifrada llegó intacta',
      texto: 'El emisor mandó el BLAKE2 de la llave cifrada. Aquí se vuelve a calcular con lo que llegó: si alguien en la red cambió un solo bit, las dos huellas no coinciden y se detiene todo.',
      dibujo: jqkve()
    },
    11: {
      titulo: jt7ba ? 'Comparando la huella del mensaje cifrado…' : j7chg ? 'El mensaje cifrado fue alterado' : 'El mensaje cifrado llegó intacto',
      texto: 'Se calcula el SHA-512 del archivo cifrado que llegó y se compara con el que venía en el paquete. Todavía no se descifra nada.',
      dibujo: jqkve()
    },
    firma: {
      titulo: jt7ba ? 'Revisando quién lo mandó…' : j7chg ? 'No se pudo confirmar quién lo mandó' : 'Lo mandó quien dice ser',
      texto: 'Con la llave pública del emisor se comprueba la firma RSA-PSS del encabezado. Además se revisa que esa llave sea la que ya se conocía de su MAC, que el paquete sea reciente (10 minutos) y que no haya llegado antes.',
      dibujo: `
        <ul class="revisiones ${j7chg ? 'mal' : ''}">
          ${['Firma RSA-PSS del encabezado', 'Llave = la conocida de su MAC', 'Paquete reciente', 'No es un paquete repetido'].map(jxwns => `<li>${jt7ba ? '<span class="girando"></span>' : jeav2(j7chg ? 'i-alerta' : 'i-check')}${jxwns}</li>`).join('')}
        </ul>
        ${j7chg ? '' : jcnik('Huella de la llave del emisor', jrst4.valor, jt7ba)}`
    },
    12: {
      titulo: jt7ba ? 'Abriendo la llave con tu llave privada…' : j7chg ? 'No se pudo abrir la llave' : 'Llave recuperada',
      texto: 'La llave de Camellia venía encerrada con RSA usando tu llave pública. Solo tu llave privada, que está guardada y protegida en este equipo, la puede abrir.',
      dibujo: `<div class="fila-dibujo">${jpher('i-candado', 'Llave cifrada', 'RSA', 'verde')}${j4u2m('RSA-2048', 'tu llave privada', jt7ba)}${jpher('i-llave', 'Llave', '256 bits', jt7ba ? '' : j7chg ? 'rojo' : 'solido')}</div>`
    },
    10: {
      titulo: jt7ba ? 'Descifrando el contenido…' : j7chg ? 'No se pudo descifrar' : 'Contenido descifrado',
      texto: 'Con esa llave, Camellia-256 regresa el contenido a como estaba. También se descifran el nombre y el tipo. El archivo cifrado se borra.',
      dibujo: `<div class="fila-dibujo">${j8qs2('Cifrado', 'lo que llegó', true, true)}${j4u2m('Camellia-256', '', jt7ba)}${j8qs2('Contenido', jt7ba ? '…' : j7chg ? 'error' : 'legible', false, true)}</div>`
    },
    13: {
      titulo: jt7ba ? 'Comprobando que es idéntico al original…' : j7chg ? 'No es igual al original' : 'Es idéntico al original',
      texto: 'Último paso: se saca el SHA-384 de lo descifrado (con nombre y tipo) y se compara con el que calculó el emisor antes de cifrar. Si coinciden, llegó exactamente lo que te mandaron.',
      dibujo: jqkve()
    }
  };
  return j6yez[jrst4.kz2cx];
}
function jt7zm(jycte, japfj, jdnwm) {
  if (jycte.k7auz === 'fin') return jehxa(jycte, jdnwm);
  if (jycte.k7auz === 'rechazo') return jjvgk(jycte);
  const j4shi = jm9h6.find(j8e78 => j8e78.id === jycte.kz2cx);
  const jhxvy = jmb3i(jycte, japfj, jdnwm);
  const j6rqs = jycte.kvtdj === 'error' && !japfj;
  const jcx5h = typeof jycte.kz2cx === 'number' ? `Paso ${jycte.kz2cx} · ` : '';
  return jczqr({
    mal: j6rqs,
    alarma: j6rqs,
    dibujo: jhxvy.dibujo,
    etiquetaIcono: j4shi.icono,
    etiqueta: `${jcx5h}${j4shi.corto} · revisión ${jm9h6.indexOf(j4shi) + 1} de ${jm9h6.length}`,
    titulo: jhxvy.titulo,
    texto: j99wy(jhxvy.texto),
    estadoHtml: j6khs(japfj, j6rqs),
    dato: japfj ? '' : jycte.texto
  });
}
function jehxa(jdvd6, jkgte) {
  const jx7tp = jkgte.paquetes[jdvd6.grupo] || {};
  const jeytj = jm9h6.find(j3pee => j3pee.id === jdvd6.kz2cx);
  let j5skx = '';
  if (jdvd6.ok && jdvd6.k9x4m !== undefined) {
    j5skx = `<div class="burbuja-texto">${j99wy(jdvd6.k9x4m)}</div>`;
  } else if (jdvd6.ok) {
    j5skx = j8qs2(jdvd6.archivo, `${ju7bd(jdvd6.kdhap)} · en recibidos`, false, false);
  }
  const jdv2c = ['BLAKE2 coincide', 'SHA-512 coincide', 'Firma válida', 'Llave abierta con RSA', 'Descifrado con Camellia', 'SHA-384 coincide'];
  return jczqr({
    mal: !jdvd6.ok,
    alarma: !jdvd6.ok,
    dibujo: `<div class="grande-icono ${jdvd6.ok ? '' : 'rojo'}">${jeav2(jdvd6.ok ? 'i-check' : 'i-x')}</div>${j5skx}`,
    etiquetaIcono: jdvd6.ok ? 'i-escudo-check' : 'i-alerta',
    etiqueta: jdvd6.ok ? `Paquete de ${jx7tp.ip || 'otro equipo'}` : 'Paquete descartado',
    titulo: jdvd6.ok ? 'Llegó íntegro' : jeytj ? `Se detuvo en ${jeytj.corto}` : 'Se descartó el paquete',
    texto: jdvd6.ok ? jdvd6.k9x4m !== undefined ? 'Pasó las 6 revisiones. El mensaje es exactamente el que te mandaron.' : `Pasó las 6 revisiones y se guardó como <b>${j99wy(jdvd6.archivo)}</b>.` : `${j99wy(jdvd6.texto)} No se abrió ni se guardó nada.`,
    extra: `
      ${jdvd6.ok ? `<ul class="resumen">${jdv2c.map(jy5z2 => `<li>${jeav2('i-check')}<span>${jy5z2}</span></li>`).join('')}</ul>` : ''}
      <div class="escena-botones">
        ${jdvd6.ok && jdvd6.archivo ? `<button class="boton boton-principal" data-accion="carpeta">${jeav2('i-carpeta')}Abrir carpeta</button>` : ''}
        <button class="boton boton-fantasma" data-accion="reporte">${jeav2('i-registro')}Guardar reporte</button>
        <button class="boton boton-fantasma" data-accion="repetir">${jeav2('i-repetir')}Ver otra vez</button>
      </div>`
  });
}
function jjvgk(jkd9n) {
  return jczqr({
    mal: true,
    alarma: true,
    dibujo: `
      <div class="fila-dibujo">
        ${jpher('i-monitor', 'Desconocido', jkd9n.ip, 'rojo')}
        ${jsthq('roja', 'i-x')}
        ${jpher('i-escudo', 'Tu equipo', '', 'verde')}
      </div>`,
    etiquetaIcono: 'i-alerta',
    etiqueta: 'Equipo no autorizado',
    titulo: 'Se rechazó una conexión',
    texto: `${j99wy(jkd9n.ip)} (MAC ${j99wy(jkd9n.kwyc4)}) no está en tu lista de equipos autorizados, así que no se le acepta nada. Si es alguien de confianza, agrégalo en Equipos.`,
    extra: `<div class="escena-botones"><button class="boton boton-fantasma" data-accion="equipos">${jeav2('i-equipos')}Ir a Equipos</button></div>`
  });
}
function j9kuj(jymf6, j96n3) {
  const jepnm = j96n3.paquetes[jymf6.grupo] || {
    ip: jymf6.ip,
    kwyc4: jymf6.kwyc4
  };
  j96n3.el('titulo').textContent = jymf6.k7auz === 'rechazo' ? `Conexión de ${jymf6.ip}` : `Paquete de ${jepnm.ip}`;
  j96n3.el('sub').textContent = `MAC ${jepnm.kwyc4 || jymf6.kwyc4} · paquete ${jymf6.grupo} de esta sesión`;
  j96n3.el('icono').innerHTML = jeav2(jymf6.k7auz === 'rechazo' ? 'i-alerta' : 'i-paquete');
}
const j338f = new jxhrv(jji39('#proceso-recepcion'), {
  pasos: jm9h6,
  htmlEscena: jt7zm,
  cabeza: j9kuj,
  vacio: jk6xn
});
j338f.paquetes = {};
j338f.numero = 0;
function j63cb(jdqzk) {
  if (!j338f.enVivo || j338f.actual === -1) {
    j338f.enVivo = true;
    j338f.mostrar(jdqzk);
  }
}
function j4njt(j8w2t) {
  jw6fb.receptorActivo = j8w2t;
  const jn993 = jw6fb.equipo?.puerto ?? 5050;
  jji39('#chip-receptor').classList.toggle('activo', j8w2t);
  jji39('#chip-receptor-texto').textContent = j8w2t ? `Receptor activo · ${jn993}` : 'Receptor detenido';
  jji39('#usuario-punto').classList.toggle('activo', j8w2t);
  jji39('#usuario-punto').title = j8w2t ? 'Receptor activo' : 'Receptor detenido';
  jji39('#radar').classList.toggle('activo', j8w2t);
  jji39('#receptor-estado').textContent = j8w2t ? 'Receptor activo' : 'Receptor detenido';
  jji39('#receptor-sub').textContent = j8w2t ? `Escuchando en el puerto ${jn993} · solo acepta equipos de tu lista` : 'Inícialo para que otro equipo te pueda enviar';
  const j65xs = jji39('#boton-receptor');
  j65xs.className = `boton ${j8w2t ? 'detener' : 'boton-principal'}`;
  j65xs.innerHTML = j8w2t ? `${jeav2('i-stop')}<span>Detener</span>` : `${jeav2('i-play')}<span>Iniciar</span>`;
  if (j338f.actual === -1) j338f.el('escenario').innerHTML = jk6xn();
  const jywqz = document.body.dataset.rol;
  let jwe3w;
  let jihzv;
  let jfyzw = true;
  if (jywqz === 'emisor') {
    jwe3w = 'Listo para enviar';
    jihzv = 'Este equipo solo envía. Puedes cambiarlo en Configuración.';
  } else if (j8w2t) {
    jwe3w = jywqz === 'receptor' ? 'Listo para recibir' : 'Listo para enviar y recibir';
    jihzv = `Receptor activo · Puerto ${jn993}`;
  } else {
    jwe3w = jywqz === 'receptor' ? 'El receptor está apagado' : 'Listo para enviar';
    jihzv = jywqz === 'receptor' ? 'Inícialo para que te puedan mandar mensajes y archivos.' : 'El receptor está apagado: nadie te puede mandar nada hasta que lo inicies.';
    jfyzw = jywqz !== 'receptor';
  }
  jji39('#hero-titulo').textContent = jwe3w;
  jji39('#hero-sub').textContent = jihzv;
  jji39('#hero-punto').classList.toggle('apagado', !jfyzw);
  jji39('#hero-punto').innerHTML = jeav2(jfyzw ? 'i-check' : 'i-wifi');
  jji39('#hero-receptor').innerHTML = j8w2t ? `${jeav2('i-stop')}<span>Detener receptor</span>` : `${jeav2('i-play')}<span>Iniciar receptor</span>`;
}
async function jy9fu() {
  const jzk6s = [jji39('#boton-receptor'), jji39('#hero-receptor')];
  jzk6s.forEach(jfuu2 => {
    jfuu2.disabled = true;
  });
  try {
    const jxstw = jw6fb.receptorActivo ? await jr9r2().ngpja() : await jr9r2().n65f9();
    if (!jxstw.ok) jev5n(jxstw.k9x4m, 'error');else j4njt(!jw6fb.receptorActivo);
  } finally {
    jzk6s.forEach(jsgf5 => {
      jsgf5.disabled = false;
    });
  }
}
function j8s2z(ja694, j4swv) {
  const jsyy9 = document.createElement('div');
  jsyy9.className = 'burbuja';
  const js3gw = ja694.k9x4m !== undefined;
  jsyy9.innerHTML = `
    <span class="burbuja-icono">${jeav2(js3gw ? 'i-mensaje' : 'i-archivo')}</span>
    <div class="burbuja-cuerpo">
      <b>${js3gw ? 'Mensaje' : j99wy(ja694.archivo)}</b>
      <small>De ${j99wy(j4swv || 'otro equipo')}${js3gw ? '' : ` · ${ju7bd(ja694.kdhap)} · guardado en recibidos`}</small>
      ${js3gw ? '<div class="burbuja-texto"></div>' : ''}
    </div>
    <span class="burbuja-hora">${j99wy(ja694.hora)}</span>`;
  if (js3gw) jsyy9.querySelector('.burbuja-texto').textContent = ja694.k9x4m;
  jji39('#bandeja').prepend(jsyy9);
  jji39('#bandeja-vacia').hidden = true;
}
function jacmq(jgf45) {
  const jjxys = j338f.numero;
  if (jgf45.evento === 'estado') {
    j4njt(jgf45.kfhm6);
  } else if (jgf45.evento === 'aviso') {
    jev5n(jgf45.texto, 'error');
  } else if (jgf45.evento === 'paquete') {
    j338f.numero += 1;
    const jknxx = j338f.numero;
    j338f.paquetes[jknxx] = {
      ip: jgf45.ip,
      kwyc4: jgf45.kwyc4,
      inicio: new Date()
    };
    j338f.guardar({
      clave: `${jknxx}-llegada`,
      k7auz: 'paso',
      grupo: jknxx,
      kz2cx: 'llegada',
      kvtdj: 'activo',
      texto: jgf45.texto
    });
    j63cb(j338f.escenas.length - 1);
    jfyq5();
  } else if (jgf45.evento === 'progreso') {
    j338f.completar(`${jjxys}-llegada`, {
      kdhap: jgf45.kdhap
    });
  } else if (jgf45.evento === 'guardado') {
    j338f.completar(`${jjxys}-llegada`, {
      kvtdj: 'ok',
      texto: jgf45.texto,
      kdhap: jgf45.kdhap
    });
  } else if (jgf45.evento === 'paso') {
    const jkmmg = jgf45.kz2cx ?? 'llegada';
    const jzipg = j338f.escenas.find(jvyng => jvyng.clave === `${jjxys}-llegada`);
    if (jkmmg !== 'llegada' && jzipg?.kvtdj === 'activo') jzipg.kvtdj = 'ok';
    j338f.guardar({
      clave: `${jjxys}-${jkmmg}`,
      k7auz: 'paso',
      grupo: jjxys,
      kz2cx: jkmmg,
      kvtdj: jgf45.kvtdj,
      texto: jgf45.texto,
      valor: jgf45.valor,
      esperado: jgf45.esperado,
      calculado: jgf45.calculado
    });
  } else if (jgf45.evento === 'rechazo') {
    j338f.numero += 1;
    const jj6xd = j338f.numero;
    j338f.paquetes[jj6xd] = {
      ip: jgf45.ip,
      kwyc4: jgf45.kwyc4,
      inicio: new Date()
    };
    j338f.guardar({
      clave: `${jj6xd}-rechazo`,
      k7auz: 'rechazo',
      grupo: jj6xd,
      ip: jgf45.ip,
      kwyc4: jgf45.kwyc4,
      texto: jgf45.texto
    });
    j63cb(j338f.escenas.length - 1);
    jev5n(jgf45.texto, 'error');
    jfyq5();
    jtjk7();
  } else if (jgf45.evento === 'fin') {
    if (j338f.paquetes[jjxys]) j338f.paquetes[jjxys].fin = new Date();
    j338f.guardar({
      clave: `${jjxys}-fin`,
      k7auz: 'fin',
      grupo: jjxys,
      ok: jgf45.ok,
      texto: jgf45.texto,
      kz2cx: jgf45.kz2cx,
      k9x4m: jgf45.k9x4m,
      archivo: jgf45.archivo,
      kdhap: jgf45.kdhap
    });
    if (jgf45.ok) {
      j8s2z(jgf45, j338f.paquetes[jjxys]?.ip);
      jev5n(jgf45.k9x4m !== undefined ? 'Llegó un mensaje nuevo' : `Llegó el archivo ${jgf45.archivo}`, 'ok');
    } else {
      jev5n(jgf45.texto, 'error');
    }
    jtjk7();
  }
}
function jfyq5() {
  if (!jji39('#pagina-recibir').classList.contains('activa')) jji39('#insignia-recibir').hidden = false;
}
function jb3ev(jvhhq) {
  const jnfgz = {
    ataque: 'Ataque simulado',
    reenvio: 'El receptor pidió repetir',
    fin: 'Resultado',
    rechazo: 'Conexión rechazada'
  };
  const jwrxv = jvhhq.kz2cx === undefined ? null : [...jeig9, ...jm9h6].find(jr3it => jr3it.id === jvhhq.kz2cx);
  const jwrbi = jvhhq.k7auz === 'paso' ? `${typeof jvhhq.kz2cx === 'number' ? `Paso ${jvhhq.kz2cx} · ` : ''}${jwrxv ? jwrxv.titulo : jvhhq.kz2cx}` : jnfgz[jvhhq.k7auz];
  const jk59p = [jvhhq.valor && `<div><small>Valor</small><code>${j99wy(jvhhq.valor)}</code></div>`, jvhhq.esperado && `<div><small>Venía en el paquete</small><code>${j99wy(jvhhq.esperado)}</code></div>`, jvhhq.calculado && `<div><small>Calculado al recibir</small><code>${j99wy(jvhhq.calculado)}</code></div>`].filter(Boolean).join('');
  const j5ck8 = jvhhq.k7auz === 'paso' ? jvhhq.kvtdj === 'ok' : jvhhq.k7auz === 'fin' ? jvhhq.ok : false;
  return `<tr class="${j5ck8 ? 'ok' : 'mal'}"><td>${j5ck8 ? '✔' : '✘'}</td><td><b>${j99wy(jwrbi)}</b><p>${j99wy(jvhhq.texto)}</p>${jk59p}</td></tr>`;
}
async function jatgy(jag9e, j7cbh, jfvr8) {
  const jpx6s = j7cbh === 'envio' ? jag9e.escenas : jag9e.escenas.filter(jiexk => jiexk.grupo === jfvr8);
  const jz6ee = jpx6s.find(j4v57 => j4v57.k7auz === 'fin' || j4v57.k7auz === 'rechazo');
  const jvmkn = new Date();
  const jb555 = jvmkn.toLocaleString('es-MX');
  let jbjz7;
  if (j7cbh === 'envio') {
    const jdgqy = jag9e.contexto;
    jbjz7 = [['Qué', jdgqy.modo === 'archivo' ? `Archivo ${jdgqy.kpmu6}` : 'Mensaje de texto'], ['Tamaño', ju7bd(jdgqy.kdhap)], ['Desde', jw6fb.equipo?.equipo || ''], ['Hacia', jdgqy.ip], ['Ataque simulado', {
      0: 'Ninguno',
      1: 'Password cifrado',
      2: 'Mensaje cifrado',
      3: 'Mensaje + SHA-512'
    }[jdgqy.ataque] || 'Ninguno'], ['Intentos', jz6ee?.intentos ?? '—']];
  } else {
    const jwmty = jag9e.paquetes[jfvr8] || {};
    jbjz7 = [['Qué', jz6ee?.archivo ? `Archivo ${jz6ee.archivo}` : jz6ee?.k9x4m !== undefined ? 'Mensaje de texto' : '—'], ['De', `${jwmty.ip} (MAC ${jwmty.kwyc4})`], ['Para', jw6fb.equipo?.equipo || '']];
  }
  const jrt6c = jz6ee ? jz6ee.ok ? 'Íntegro' : 'Falló o fue alterado' : 'Sin terminar';
  const jkeeh = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Reporte NetLock</title>
<style>
body{font-family:"Segoe UI",system-ui,sans-serif;color:#17211C;max-width:860px;margin:32px auto;padding:0 20px;font-size:14px}
h1{font-size:22px;margin:0 0 4px}h1+p{color:#66736B;margin:0 0 20px}
.datos{display:grid;grid-template-columns:160px 1fr;gap:4px 12px;margin-bottom:18px}.datos b{color:#66736B;font-weight:600}
.resultado{display:inline-block;padding:4px 12px;border-radius:99px;font-weight:700;margin-bottom:18px}
.resultado.ok{background:#E2F4E9;color:#0C6A3F}.resultado.mal{background:#FDECE8;color:#B23A26}
table{width:100%;border-collapse:collapse}td{border-top:1px solid #E3E8E0;padding:10px 8px;vertical-align:top}
td:first-child{width:24px;font-weight:700}tr.intento td{background:#F3F6F1;color:#66736B;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.5px;padding:6px 8px}tr.ok td:first-child{color:#12824E}tr.mal td:first-child{color:#D04A33}
td p{margin:2px 0 6px;color:#2E3B34}small{display:block;color:#66736B;font-size:11px;margin-top:4px}
code{font-family:Consolas,monospace;font-size:11px;word-break:break-all}
</style></head><body>
<h1>Reporte de ${j7cbh === 'envio' ? 'envío' : 'recepción'} · NetLock</h1><p>Generado el ${j99wy(jb555)}</p>
<div class="resultado ${jz6ee?.ok ? 'ok' : 'mal'}">${jrt6c}</div>
<div class="datos">${jbjz7.map(([juyn9, jctjp]) => `<b>${j99wy(juyn9)}</b><span>${j99wy(jctjp)}</span>`).join('')}</div>
<table>${jpx6s.map((j4vdz, jx5ps) => {
    const jp6yj = j7cbh === 'envio' && j4vdz.k7auz !== 'fin' && (jx5ps === 0 || jpx6s[jx5ps - 1].grupo !== j4vdz.grupo);
    return `${jp6yj ? `<tr class="intento"><td colspan="2">Intento ${j4vdz.grupo}</td></tr>` : ''}${jb3ev(j4vdz)}`;
  }).join('')}</table>
<p style="color:#66736B;margin-top:24px">Algoritmos: Camellia-256-CBC, PBKDF2 (200,000 iteraciones), RSA-2048 OAEP, SHA-384, SHA-512, BLAKE2b y firma RSA-PSS.</p>
</body></html>`;
  const j2v35 = j6ia9 => String(j6ia9).padStart(2, '0');
  const jdvwd = `${jvmkn.getFullYear()}${j2v35(jvmkn.getMonth() + 1)}${j2v35(jvmkn.getDate())}_${j2v35(jvmkn.getHours())}${j2v35(jvmkn.getMinutes())}`;
  const jev7u = await jr9r2().n6msi(`reporte_${j7cbh}_${jdvwd}.html`, jkeeh);
  if (jev7u.ok) jev5n('Reporte guardado. Ábrelo en el navegador para imprimirlo como PDF', 'ok');
}
function jtkw4() {
  const jqfu5 = j3wvf('netlock-rol');
  jt9z3('.rol').forEach(jh49d => jh49d.classList.toggle('ultimo', jh49d.dataset.rol === jqfu5));
  jji39('#selector-rol').hidden = false;
  jji39(`.rol[data-rol="${jqfu5 || 'ambos'}"]`)?.focus();
}
async function j4nrd(jshaz) {
  document.body.dataset.rol = jshaz;
  j7jem('netlock-rol', jshaz);
  jji39('#texto-rol').textContent = `Rol: ${jqy9i[jshaz]}`;
  jji39('#selector-rol').hidden = true;
  if (jshaz === 'receptor' && !jw6fb.receptorActivo || jshaz === 'emisor' && jw6fb.receptorActivo) {
    await jy9fu();
  }
  j4njt(jw6fb.receptorActivo);
  jhhn2(jshaz === 'emisor' ? 'enviar' : jshaz === 'receptor' ? 'recibir' : 'panel');
}
function j5mek() {
  const jrsgp = jw6fb.macs;
  jji39('#macs-sub').textContent = `${jrsgp.length} ${jrsgp.length === 1 ? 'equipo autorizado' : 'equipos autorizados'} · solo ellos pueden hablar con este equipo`;
  jji39('#macs-vacia').hidden = jrsgp.length > 0;
  jji39('#lista-macs').innerHTML = jrsgp.map(j9pbc => `
    <div class="mac-fila">
      <div class="mac-avatar">${jeav2(jw6fb.macsPropias.has(j9pbc.kwyc4) ? 'i-laptop' : 'i-monitor')}</div>
      <div class="mac-datos">
        <div class="mac-nombre">${j99wy(j9pbc.kpmu6)}${jw6fb.macsPropias.has(j9pbc.kwyc4) ? '<span class="mac-propia">Esta PC</span>' : ''}</div>
        <div class="mac-direccion">${j99wy(j9pbc.kwyc4)}</div>
        <div class="mac-llave">${jeav2('i-llave')}${j9pbc.kh25f ? `Llave ${j99wy(j9pbc.kh25f)}` : 'Llave aún no conocida (se guarda en el primer envío)'}</div>
      </div>
      <span class="estado ok">Autorizado</span>
      <button class="mac-menu-boton" data-menu-mac="${j99wy(j9pbc.kwyc4)}" title="Más opciones">${jeav2('i-puntos')}</button>
    </div>`).join('');
  jyqbf();
}
function jpw83(jvw23) {
  const jdc7y = jvw23.closest('.mac-fila');
  const j9qem = jdc7y.querySelector('.mac-menu');
  jt9z3('.mac-menu').forEach(j7ewh => j7ewh.remove());
  if (j9qem) return;
  const jtetm = document.createElement('div');
  jtetm.className = 'mac-menu';
  jtetm.innerHTML = `<button data-borrar-mac="${j99wy(jvw23.dataset.menuMac)}">${jeav2('i-basura')}Quitar de la lista</button>`;
  jdc7y.appendChild(jtetm);
}
function ju7bj(jx3bt) {
  jji39('#caja-agregar').hidden = !jx3bt;
  if (jx3bt) jji39('#campo-mac-nombre').focus();
}
async function jmecr(j9z7f = false) {
  const jn5v6 = await jr9r2().nwd6e();
  if (j9z7f && JSON.stringify(jn5v6) === JSON.stringify(jw6fb.macs)) return;
  jw6fb.macs = jn5v6;
  j5mek();
}
function jrwec(jv2vk) {
  if (jv2vk.evento === 'fin') return true;
  if (jv2vk.evento !== 'paso' || jv2vk.kvtdj !== 'ok') return false;
  return jv2vk.canal === 'envio' && jv2vk.kz2cx === 1 || jv2vk.canal === 'recepcion' && jv2vk.kz2cx === 'firma';
}
async function j3pkq(jvj9w, jh33q) {
  const jg8d7 = await jr9r2().nv4vf(jvj9w, jh33q);
  if (!jg8d7.ok) {
    jev5n(jg8d7.k9x4m, 'error');
    return false;
  }
  jw6fb.macs = jg8d7.macs;
  j5mek();
  jev5n('Equipo agregado', 'ok');
  return true;
}
function j8eag(jhteb) {
  const jn92c = jhteb.value.toUpperCase().replace(/[^0-9A-F]/g, '').slice(0, 12);
  jhteb.value = jn92c.match(/.{1,2}/g)?.join('-') ?? '';
}
function jse77(j33pg) {
  if (jw6fb.filtro === 'todo') return true;
  if (jw6fb.filtro === 'alertas') return j33pg.nivel === 'error' || j33pg.nivel === 'alerta';
  return j33pg.canal === jw6fb.filtro;
}
function jj877(jz5rn) {
  const jc37t = {
    envio: 'Envío',
    recepcion: 'Recepción',
    macs: 'Equipos'
  };
  const j2zwz = {
    envio: 'i-enviar',
    recepcion: 'i-recibir',
    macs: 'i-equipos'
  };
  const jtu66 = jz5rn.nivel === 'error' || jz5rn.nivel === 'alerta' ? 'i-alerta' : jz5rn.evento === 'paso' ? 'i-check' : j2zwz[jz5rn.canal] || 'i-registro';
  const jbvxr = `${jc37t[jz5rn.canal] || jz5rn.canal}${jz5rn.evento === 'paso' && jz5rn.kz2cx !== null ? ` · paso ${jz5rn.kz2cx}` : ''}`;
  return `<li class="linea-registro ${jz5rn.canal} ${jz5rn.nivel}">
    <span class="lr-icono">${jeav2(jtu66)}</span>
    <div class="lr-cuerpo">
      <b>${j99wy(jz5rn.texto)}</b>
      <small>${j99wy(jbvxr)}${jz5rn.valor ? ` · <code>${j99wy(jz5rn.valor)}</code>` : ''}</small>
    </div>
    <span class="lr-hora">${j99wy(jz5rn.hora)}</span>
  </li>`;
}
function js7b9() {
  const jb2vd = jw6fb.registro.filter(jse77);
  jji39('#consola').innerHTML = jb2vd.map(jj877).join('');
  jji39('#consola-vacia').hidden = jb2vd.length > 0;
  jji39('#consola').scrollTop = jji39('#consola').scrollHeight;
}
function j4tky(j9tb4) {
  if (j9tb4.evento === 'paso' && j9tb4.kvtdj === 'activo' || j9tb4.evento === 'progreso') return;
  jw6fb.registro.push(j9tb4);
  if (jw6fb.registro.length > 800) jw6fb.registro.shift();
  if (!jse77(j9tb4)) return;
  const jkddc = jji39('#consola');
  const jgvw5 = jkddc.scrollHeight - jkddc.scrollTop - jkddc.clientHeight < 40;
  jkddc.insertAdjacentHTML('beforeend', jj877(j9tb4));
  jji39('#consola-vacia').hidden = true;
  if (jgvw5) jkddc.scrollTop = jkddc.scrollHeight;
}
let jiurg = false;
async function j8amn() {
  if (jiurg) return;
  jiurg = true;
  try {
    const jx9ze = await jr9r2().n6fy4();
    for (const j63k6 of jx9ze) {
      j4tky(j63k6);
      if (j63k6.canal === 'envio') jgvfj(j63k6);else if (j63k6.canal === 'recepcion') jacmq(j63k6);
    }
    if (jx9ze.some(jrwec)) jmecr(true);
  } catch (jkpn9) {
    console.error(jkpn9);
  } finally {
    jiurg = false;
  }
}
function jz7th() {
  if (jji39('#pagina-enviar').classList.contains('activa') && jji39('#pagina-enviar').dataset.vista === 'proceso') return jdu79;
  if (jji39('#pagina-recibir').classList.contains('activa') && j338f.actual >= 0) return j338f;
  return null;
}
function jyyf5() {
  jt9z3('.menu-item').forEach(jnjy8 => jnjy8.addEventListener('click', () => jhhn2(jnjy8.dataset.pagina)));
  jji39('#chip-receptor').addEventListener('click', () => jhhn2('recibir'));
  jji39('#boton-usuario').addEventListener('click', () => jhhn2('config'));
  document.addEventListener('click', jcgnx => {
    const jzc42 = jcgnx.target.closest('[data-copiar]');
    if (jzc42 && jzc42.dataset.copiar) jmq3p(jzc42.dataset.copiar);
    const ju8qs = jcgnx.target.closest('[data-registrar-propia]');
    if (ju8qs) j3pkq(`${jw6fb.equipo.equipo} (esta PC)`, ju8qs.dataset.registrarPropia);
    const ji5mj = jcgnx.target.closest('[data-menu-mac]');
    if (ji5mj) jpw83(ji5mj);else if (!jcgnx.target.closest('.mac-menu')) jt9z3('.mac-menu').forEach(jzuxz => jzuxz.remove());
    const j962h = jcgnx.target.closest('[data-borrar-mac]');
    if (j962h) {
      jeg8v(j962h, 'Clic otra vez para quitarlo', async () => {
        const jh45d = await jr9r2().n8uj2(j962h.dataset.borrarMac);
        jw6fb.macs = jh45d.macs;
        j5mek();
        jev5n('Equipo quitado de la lista', 'ok');
      });
    }
    const jgsyh = jcgnx.target.closest('[data-accion]');
    if (jgsyh) {
      const jq6z7 = jgsyh.closest('#proceso-envio') ? jdu79 : j338f;
      const j7c2m = jq6z7.escena;
      if (jgsyh.dataset.accion === 'otro') j87yw(jdu79.escenas.at(-1)?.ok);
      if (jgsyh.dataset.accion === 'repetir') jq6z7.repetir(jq6z7 === jdu79 ? 1 : j7c2m.grupo);
      if (jgsyh.dataset.accion === 'reporte') jatgy(jq6z7, jq6z7 === jdu79 ? 'envio' : 'recepcion', j7c2m.grupo);
      if (jgsyh.dataset.accion === 'carpeta') jr9r2().nh8mg();
      if (jgsyh.dataset.accion === 'equipos') jhhn2('macs');
    }
    const jp4ru = jcgnx.target.closest('[data-vel]');
    if (jp4ru) {
      jssgk.velocidad = jp4ru.dataset.vel;
      j7jem('netlock-velocidad', jssgk.velocidad);
      j38vn();
    }
    if (jcgnx.target.closest('[data-control="paso-a-paso"]')) {
      jssgk.pasoAPaso = !jssgk.pasoAPaso;
      j7jem('netlock-paso-a-paso', jssgk.pasoAPaso ? '1' : '0');
      j38vn();
    }
  });
  document.addEventListener('keydown', jkz82 => {
    if (jkz82.target instanceof Element && jkz82.target.closest('input, textarea')) return;
    const j37yk = jz7th();
    if (!j37yk) return;
    if (jkz82.key === 'ArrowRight') {
      j37yk.ir(j37yk.actual + 1);
      jkz82.preventDefault();
    }
    if (jkz82.key === 'ArrowLeft') {
      j37yk.ir(j37yk.actual - 1);
      jkz82.preventDefault();
    }
  });
  jt9z3('.entrada').forEach(jcmdk => jcmdk.addEventListener('input', () => jcmdk.classList.remove('invalida')));
  jt9z3('#selector-modo button').forEach(jip3w => jip3w.addEventListener('click', () => jpu3c(jip3w.dataset.modo)));
  jt9z3('#selector-ataque .ataque').forEach(jyyci => jyyci.addEventListener('click', () => {
    jw6fb.ataque = jyyci.dataset.ataque;
    const j6pmw = jji39('#ataque-elegido');
    j6pmw.textContent = jw6fb.ataque === '0' ? 'Sin ataque' : `Ataque: ${jyyci.querySelector('strong').textContent}`;
    j6pmw.classList.toggle('peligro', jw6fb.ataque !== '0');
    jt9z3('#selector-ataque .ataque').forEach(je98b => je98b.classList.toggle('activo', je98b === jyyci));
  }));
  jji39('#campo-mensaje').addEventListener('input', jfxcp);
  jji39('#campo-password').addEventListener('input', jrg6s);
  jji39('#campo-ip').addEventListener('input', () => {
    jji39('#verificacion').hidden = true;
    jji39('#ip-ok').hidden = true;
  });
  jji39('#campo-ip').addEventListener('keydown', jwx79 => {
    if (jwx79.key === 'Enter') jfnek();
  });
  jji39('#boton-verificar').addEventListener('click', jfnek);
  jji39('#boton-archivo').addEventListener('click', jt79r);
  jji39('#boton-enviar').addEventListener('click', jbidg);
  jt9z3('.ver-password').forEach(jfwhc => jfwhc.addEventListener('click', () => {
    const j6k2y = document.getElementById(jfwhc.dataset.objetivo);
    const juz2n = j6k2y.type === 'password';
    j6k2y.type = juz2n ? 'text' : 'password';
    jfwhc.innerHTML = jeav2(juz2n ? 'i-ojo-no' : 'i-ojo');
  }));
  jji39('#boton-receptor').addEventListener('click', jy9fu);
  jji39('#boton-carpeta').addEventListener('click', () => jr9r2().nh8mg());
  jji39('#boton-agregar').addEventListener('click', () => ju7bj(jji39('#caja-agregar').hidden));
  jji39('#boton-cancelar-mac').addEventListener('click', () => ju7bj(false));
  jji39('#campo-mac').addEventListener('input', j3t9k => j8eag(j3t9k.target));
  jji39('#boton-registrar-mac').addEventListener('click', async () => {
    const jrsxw = jji39('#campo-mac');
    if (jrsxw.value.length !== 17) {
      jrsxw.classList.add('invalida');
      jev5n('La MAC debe tener 12 dígitos hexadecimales', 'error');
      return;
    }
    if (await j3pkq(jji39('#campo-mac-nombre').value, jrsxw.value)) {
      jrsxw.value = '';
      jji39('#campo-mac-nombre').value = '';
      ju7bj(false);
    }
  });
  jt9z3('#filtros-registro [data-filtro]').forEach(j4en8 => j4en8.addEventListener('click', () => {
    jw6fb.filtro = j4en8.dataset.filtro;
    jt9z3('#filtros-registro [data-filtro]').forEach(jwam4 => jwam4.classList.toggle('activo', jwam4 === j4en8));
    js7b9();
  }));
  jji39('#boton-limpiar-registro').addEventListener('click', () => {
    jw6fb.registro = [];
    js7b9();
  });
  jt9z3('.rol').forEach(jbqbk => jbqbk.addEventListener('click', () => j4nrd(jbqbk.dataset.rol)));
  jji39('#boton-rol').addEventListener('click', jtkw4);
  jt9z3('#selector-tema button').forEach(jfz9y => jfz9y.addEventListener('click', () => jy3xp(jfz9y.dataset.tema)));
  jji39('#boton-borrar-historial').addEventListener('click', jztxt => {
    jeg8v(jztxt.currentTarget, 'Clic otra vez', async () => {
      await jr9r2().nqsz2();
      await jtjk7();
      jev5n('Historial borrado', 'ok');
    });
  });
  jji39('#hero-enviar').addEventListener('click', () => jhhn2('enviar'));
  jji39('#hero-receptor').addEventListener('click', jy9fu);
  jji39('#ver-todo').addEventListener('click', () => jhhn2('registro'));
}
async function jzwer() {
  jyyf5();
  jbhh2();
  j38vn();
  jt9z3('#selector-tema button').forEach(jkahw => jkahw.classList.toggle('activo', jkahw.dataset.tema === document.documentElement.dataset.theme));
  jbv6w();
  js7b9();
  await jbmxa();
  await jmecr();
  await jtjk7();
  setInterval(j8amn, 250);
  setInterval(() => {
    jdu79.avanzar();
    j338f.avanzar();
  }, 200);
  setInterval(() => {
    if (jafke.includes(jkhsk())) j5rfr();
  }, 3000);
  jtkw4();
}
if (window.pywebview?.api) jzwer();else window.addEventListener('pywebviewready', jzwer, {
  once: true
});