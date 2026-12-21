// js/utils.js
// Responsabilidad: constantes, utilidades puras, canonicalLabel, planItems.
// No importa nada de otros módulos.
// Todos los demás módulos dependen de este.

// ── CONSTANTES ────────────────────────────────────────────────────────────────

const MONTHS = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const MSHORT = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];

// Categorías oficiales v2.0 — íconos por nombre (sin emoji en la clave)
const ICONS = {
  'Vivienda':                  '🏠',
  'Alimentación':              '🧺',
  'Transporte':                '🚗',
  'Entretenimiento y Salidas': '🍿',
  'Vestuario':                 '👕',
  'Salud y Belleza':           '💅',
  'Educación':                 '📚',
  'Seguros e Impuestos':       '🛡️',
  'Regalos y Celebraciones':   '🎁',
  'Ahorro':                    '🐷',
  'Servicio Doméstico':        '🤝',
  'Mascotas':                  '🐶',
  'Deudas':                    '💳',
  'Otros':                     '💸'
};

// ── LEER UN MONTO ESCRITO ─────────────────────────────────────────────────────
// ÚNICA función para pasar a número lo que se escribe en una caja de monto. En pesos no hay centavos: punto y
// coma separan miles ($500.000, 500,000 y 500000 son lo mismo). Solo son decimales si después del último
// quedan una o dos cifras (12500.50), y se redondean. Nunca usar parseFloat en un monto: lee 500.000 como 500.
function leerMonto(v) {
  const s = String(v == null ? '' : v).replace(/[^0-9.,]/g, '');
  const m = s.match(/^(.*\d)[.,](\d{1,2})$/);
  const n = m ? parseFloat(m[1].replace(/[.,]/g, '') + '.' + m[2]) : parseInt(s.replace(/[.,]/g, ''), 10);
  return Math.round(n) || 0;
}

// ── GRUPOS DE GASTO — DA-43, punto 5 ─────────────────────────────────────────
// Según la pantalla del onboarding donde se pregunta cada categoría. Las demás son lo que se puede ajustar.
const GRUPO_ESENCIAL = ['Vivienda', 'Alimentación'];
const GRUPO_CADA_MES = ['Transporte', 'Servicio Doméstico', 'Educación', 'Salud y Belleza', 'Seguros e Impuestos', 'Mascotas', 'Deudas'];

// ── CATÁLOGO DE REGISTRO DIARIO — DA-10 ──────────────────────────────────────
// SEPARADO de defD(). Solo para el selector del tab Hoy.
// Regla: cuando el usuario elige "Otros", la nota es OBLIGATORIA.

const DAILY_ITEMS = {
  '🏠 Vivienda': [
    'Arriendo / Hipoteca','Administración','Agua y Energía',
    'Gas','Internet','Telefonía','Mantenimiento Hogar','Otros'
  ],
  '🧺 Alimentación': [
    'Frutas y Verduras','Aseo y Víveres','Loncheras','Otros'
  ],
  '🚗 Transporte': [
    'Combustible','Transporte Público','Peajes',
    'Parqueaderos','Mantenimiento Vehículo','Cuota Crédito / Leasing','Otros'
  ],
  '🍿 Entretenimiento y Salidas': [
    'Streaming','Restaurantes','Cine','Salidas','Viajes','Vacaciones','Otros'
  ],
  '👕 Vestuario': [
    'Ropa','Zapatos','Uniformes','Otros'
  ],
  '💅 Salud y Belleza': [
    'Medicina Prepagada','Gimnasio','Droguería',
    'Cita Médica','Cita Pediátrica','Peluquería','Servicios Estéticos','Otros'
  ],
  '📚 Educación': [
    'Universidad','Colegio','Jardín','Matrícula','Actividades Extracurriculares','Otros'
  ],
  '🛡️ Seguros e Impuestos': [
    'Seguro de Vida','Seguro de Hogar','Seguro Vehículo',
    'SOAT','Impuestos Vehículo','Impuesto Predial','Otros'
  ],
  '🎁 Regalos y Celebraciones': [
    'Regalos','Celebraciones','Otros'
  ],
  '🐷 Ahorro': [
    'Ahorro Programado','Fondo Emergencia','Otros'
  ],
  '🤝 Servicio Doméstico': [
    'Salario','Prestaciones','Intereses Cesantías','Cesantías','Prima Junio','Prima Diciembre','Otros'
  ],
  '🐶 Mascotas': [
    'Alimento','Veterinario','Vacunas y desparasitación',
    'Baño y peluquería','Guardería / Paseador','Arena y accesorios','Otros'
  ],
  // DA-44: cuotas con bancos y entidades. La hipoteca va en Vivienda y la cuota del carro en Transporte
  '💳 Deudas': [
    'Tarjetas de Crédito','Créditos','Libranzas','Otros'
  ]
};

// ── RENOMBRES HISTÓRICOS ──────────────────────────────────────────────────────

const ITEM_RENAMES = {
  'Seguro vida / hogar':      'Seguro de Vida',
  'Seguro de vida / hogar':   'Seguro de Vida',
  'Impuesto vehículo':        'Impuestos Vehículo',
  'Impuestos vehículo':       'Impuestos Vehículo',
  'SOAT vehículo':            'SOAT',
  'Combustible / peajes':     'Combustible',
  'Gasolina':                 'Combustible',
  'Colegios / universidades': 'Colegio',
  'Ahorro mensual':           'Ahorro Programado',
  'Ahorro programado':        'Ahorro Programado',
  'Fondo emergencia':         'Fondo Emergencia',
  'Transporte público':       'Transporte Público',
  'Mantenimiento hogar':      'Mantenimiento Hogar',
  'Mantenimiento vehículo':   'Mantenimiento Vehículo',
  'Cuota crédito / leasing':  'Cuota Crédito / Leasing',
  'Frutas y verduras':        'Frutas y Verduras',
  'Aseo y víveres':           'Aseo y Víveres',
  'Lonchera':                 'Loncheras',
  'Medicina prepagada':       'Medicina Prepagada',
  'Cita médica':              'Cita Médica',
  'Citas médicas':            'Cita Médica',
  'Cita pediátrica':          'Cita Pediátrica',
  'Citas pediátricas':        'Cita Pediátrica',
  'Servicios estéticos':      'Servicios Estéticos',
  'Actividades extracurriculares': 'Actividades Extracurriculares',
  'Seguro vehículo':          'Seguro Vehículo',
  'Seguro de hogar':          'Seguro de Hogar',
  'Seguro de vida':           'Seguro de Vida',
  'Impuesto predial':         'Impuesto Predial',
  'Salario empleada':         'Salario',
  'Salario niñera':           'Salario',
  'Salario Empleada':         'Salario',
  'Salario Niñera':           'Salario',
  'Uniforme':                 'Uniformes',
  'Parqueadero':              'Parqueaderos'
};

const CAT_RENAMES = {
  'Entretenimiento':    'Entretenimiento y Salidas',
  'Servicio doméstico': 'Servicio Doméstico'
};

// ── FORMATEADORES ─────────────────────────────────────────────────────────────

function fmt(n) {
  return '$' + Math.round(n || 0).toLocaleString('es-CO');
}

// ── SEMÁFORO — DA-41 ──────────────────────────────────────────────────────────
// ÚNICO lugar con los umbrales: hasta 85 % va bien, hasta el límite atención, más del límite alerta.
// Pasarse se mira sin redondear: con $1 de más ya es alerta, aunque pct diga 100 (DA-41, paso 5).
// estado es a la vez la clase CSS que da el color (.bien, .atencion, .alerta, .neutro).
// pct va sin recortar en 100: quien pinta una barra recorta el ancho, no el color (D11).
// Sin límite (categoría sin presupuesto): pct -1 y estado neutro.

function estadoSemaforo(gastado, limite) {
  if (!(limite > 0)) return { pct: -1, estado: 'neutro' };
  const pct = Math.round((gastado / limite) * 100);
  return { pct, estado: gastado > limite ? 'alerta' : pct > 85 ? 'atencion' : 'bien' };
}

// El ahorro no es un gasto: llegar a la meta, o pasarla, va bien; que falte es atención, nunca alerta
// (docs/ui_guide.md, sección 5). Lo usan Cómo vamos y el Semáforo de Análisis.
function estadoAhorro(ahorrado, meta) {
  if (!(meta > 0)) return { pct: -1, estado: 'neutro' };
  return { pct: Math.round((ahorrado / meta) * 100), estado: ahorrado >= meta ? 'bien' : 'atencion' };
}

// Carga de deudas (DA-44): qué parte de los ingresos fijos se va en cuotas de tarjetas y créditos. Hasta 30 % no
// se dice nada; desde 30 % es atención y más de 40 %, alerta. Se compara sin redondear, como el semáforo.
function cargaDeudas(cuotas, ingresosFijos) {
  if (!(cuotas > 0) || !(ingresosFijos > 0)) return { pct: 0, estado: '' };
  const parte = cuotas / ingresosFijos;
  return { pct: Math.round(parte * 100), estado: parte > .4 ? 'alerta' : parte >= .3 ? 'atencion' : '' };
}

// ── ÍTEMS DE CATEGORÍA ────────────────────────────────────────────────────────

// DA-2: planItems() es la única forma correcta de obtener ítems de una categoría
function isAutoItem(item) {
  return !!item && (item.auto === true || /Gastos hormiga/i.test(item.label || ''));
}

function planItems(cat) {
  return (cat.items || []).filter(item => !isAutoItem(item));
}

function stripAutoItems(data) {
  if (data && data.categories)
    data.categories = data.categories.map(cat => ({ ...cat, items: planItems(cat) }));
  return data;
}

function mergeItem(base, item) {
  base.value  = (base.value  || 0) + (item.value  || 0);
  base.budget = Math.max(base.budget || 0, item.budget || 0);
  base.fixed  = !!(base.fixed || item.fixed);
  if (item.by) base.by = item.by;
  if (item.frecuencia && !base.frecuencia) base.frecuencia = item.frecuencia;
  if (item.months || base.months)
    base.months = [...new Set([...(base.months || []), ...(item.months || [])])].sort((a, b) => a - b);
}

function normalizeCategoryItems(cat) {
  const byLabel = {};
  planItems(cat).forEach(item => {
    const label = ITEM_RENAMES[item.label] || item.label;
    const clean = { ...item, label, auto: false };
    if (byLabel[label]) mergeItem(byLabel[label], clean);
    else byLabel[label] = clean;
  });
  return Object.values(byLabel);
}

// ── RETO CANÓNICO — DA-34 ─────────────────────────────────────────────────────
// Hasta v2.3, el reto "acuerdo" guardaba dos respuestas según el tipo de hogar:
// "No nos ponemos de acuerdo" (pareja/familia) y "Gasto más de lo que gano" (soltero).
// El caso soltero tiene id propio ("sobregasto"). Lo ya guardado se traduce al leer,
// sin reescribir Firebase; se corrige solo la próxima vez que el hogar guarde el reto.
// Límite aceptado: un hogar que cambió de tipo con Reconfigurar se puede traducir mal.

function retoCanonico(meta) {
  if (!meta || !meta.reto) return (meta && meta.reto) || null;
  const tipo = meta.tipoHogar; // DA-38: loadHogar ya normalizó meta.tipo
  if (meta.reto === 'acuerdo' && tipo === 'soltero') return 'sobregasto';
  return meta.reto;
}

// ── ESCAPE HTML ───────────────────────────────────────────────────────────────
// Para textos que escribe una persona (nombre del hogar, nombres de miembros) dentro de innerHTML.

// Escritura o lectura que la pantalla espera. Sin conexión, Firebase no falla: se queda esperando. Por eso
// aquí falla de una vez si no hay conexión, o a los 15 segundos, y quien llama puede mostrar el aviso.
async function conLimite(fn) {
  if (!navigator.onLine) throw new Error('sin conexión');
  let reloj;
  const limite = new Promise((_, no) => { reloj = setTimeout(() => no(new Error('tardó demasiado')), 15000); });
  try { return await Promise.race([fn(), limite]); } finally { clearTimeout(reloj); }
}

function escHtml(t) {
  return String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
}

// ── CATÁLOGO DE TIPOS DE HOGAR ────────────────────────────────────────────────
// Única fuente de las tarjetas de tipo: Crear hogar (hogar.js) y P1 de Actualizar (presupuesto.js).
// El orden del arreglo es el orden en pantalla.

// DA-40: los textos describen quién organiza, sin hablar de plata; En pareja y Familia los separan los hijos.
const TIPOS_HOGAR = [
  { id:'soltero', icon:'🧍',       label:'Solo',      sub:'Yo organizo mi hogar' },
  { id:'pareja',  icon:'👫',       label:'En pareja', sub:'Organizamos un hogar de dos' },
  { id:'familia', icon:'👨‍👩‍👧', label:'Familia',   sub:'Organizamos un hogar con hijos' }
];

// Con quién se comparte el código del hogar, según el tipo (DA-37). null en Solo:
// un hogar de una persona no ve código ni invitación (el código sigue en Config).
function conQuienSeComparte(tipoHogar) {
  if (tipoHogar === 'soltero') return null;
  return tipoHogar === 'pareja' ? 'tu pareja' : 'quien organiza el hogar contigo';
}

// ── CATÁLOGO DE RETOS ─────────────────────────────────────────────────────────
// Única fuente de los retos de P2 (presupuesto.js) y de la fila "Mi/Nuestro reto" de Config (ui.js).
// label: [singular, plural] según el tipo de hogar. para: 'uno' (soltero), 'varios' (pareja/familia)
// o ausente (todos). meta: qué se quiere lograr (tarjeta del reto y revisión de año). El orden del objeto es el orden en pantalla.

const RETOS = {
  invisible:  { icon:'💸', label:['No sé en qué se va el dinero', 'No sé en qué se va el dinero'],
                sub:'El mes acaba y no queda nada',
                meta:'Saber en qué se fue lo que entró' },
  acuerdo:    { icon:'🤝', label:['No nos ponemos de acuerdo', 'No nos ponemos de acuerdo'],
                sub:'Cada uno ve el dinero diferente',
                meta:'Hablarlo 10 minutos al mes y decidir una cosa', para:'varios' },
  sobregasto: { icon:'😰', label:['Gasto más de lo que gano', 'Gasto más de lo que gano'],
                sub:'Siempre falta antes de que acabe el mes',
                meta:'Gastar menos de lo que entra', para:'uno' },
  justo:      { icon:'😓', label:['Siempre llego muy justo', 'Siempre llegamos muy justos'],
                sub:'Falta plata o las cuotas no dejan respirar',
                meta:'Que la plata de mercado y salidas alcance todo el mes' },
  ahorro:     { icon:'🏦', label:['Quiero ahorrar pero no logro', 'Queremos ahorrar pero no logramos'],
                sub:'La plata siempre se gasta primero',
                meta:'Separar el ahorro antes de gastar' }
};

// Opciones de P2 para un tipo de hogar: [{ id, icon, label, sub }]
function retoOpciones(tipoHogar) {
  const uno = tipoHogar === 'soltero';
  return Object.keys(RETOS)
    .filter(id => !RETOS[id].para || RETOS[id].para === (uno ? 'uno' : 'varios'))
    .map(id => ({ id, icon: RETOS[id].icon, label: RETOS[id].label[uno ? 0 : 1], sub: RETOS[id].sub }));
}

// Texto de un reto guardado, sin ícono (Config). null si no hay reto o no se reconoce.
function retoTexto(id, tipoHogar) {
  const r = id && RETOS[id];
  return r ? r.label[tipoHogar === 'soltero' ? 0 : 1] : null;
}

// ── CANONICAL LABEL — DA-3 ────────────────────────────────────────────────────
// Repara encodings corruptos. NUNCA modificar sin revisar migraciones históricas.

function canonicalLabel(label) {
  if (!label) return '';
  const EXACT = {
    'Agua y Energ?a':'Agua y Energía','Administraci?n':'Administración',
    'Alimentaci?n':'Alimentación','Aseo y v?veres':'Aseo y víveres',
    'Transporte p?blico':'Transporte público','Educaci?n':'Educación',
    'Jard?n':'Jardín','Servicio Dom?stico':'Servicio Doméstico',
    'Intereses Cesant?as Empleada':'Intereses Cesantías Empleada',
    'Cesant?as Empleada':'Cesantías Empleada',
    'Prima Medio A?o Empleada':'Prima Junio Empleada',
    'Prima Fin de A?o Empleada':'Prima Diciembre Empleada',
    'Salario Ni?era':'Salario Niñera',
    'Intereses Cesant?as Ni?era':'Intereses Cesantías Niñera',
    'Cesant?as Ni?era':'Cesantías Niñera',
    'Prima Medio A?o Ni?era':'Prima Junio Niñera',
    'Prima Fin de A?o Ni?era':'Prima Diciembre Niñera',
    'Prima Junio Ni?era':'Prima Junio Niñera',
    'Prima Diciembre Ni?era':'Prima Diciembre Niñera',
    'Peluquer?a':'Peluquería','Depilaci?n':'Depilación',
    'Droguer?a':'Droguería','Citas m?dicas':'Citas médicas',
    'Citas pedi?tricas':'Citas pediátricas',
    'Seguro veh?culo':'Seguro vehículo',
    'Impuestos veh?culo':'Impuestos vehículo',
    'SOAT veh?culo':'SOAT vehículo',
    'Agua y Energ\uFFFDa':'Agua y Energía','Administraci\uFFFDn':'Administración',
    'Alimentaci\uFFFDn':'Alimentación','Aseo y v\uFFFDveres':'Aseo y víveres',
    'Transporte p\uFFFDblico':'Transporte público','Educaci\uFFFDn':'Educación',
    'Jard\uFFFDn':'Jardín','Servicio Dom\uFFFDstico':'Servicio Doméstico',
    'Intereses Cesant\uFFFDas Empleada':'Intereses Cesantías Empleada',
    'Cesant\uFFFDas Empleada':'Cesantías Empleada',
    'Prima Medio A\uFFFDo Empleada':'Prima Junio Empleada',
    'Prima Fin de A\uFFFDo Empleada':'Prima Diciembre Empleada',
    'Salario Ni\uFFFDera':'Salario Niñera',
    'Intereses Cesant\uFFFDas Ni\uFFFDera':'Intereses Cesantías Niñera',
    'Cesant\uFFFDas Ni\uFFFDera':'Cesantías Niñera',
    'Prima Medio A\uFFFDo Ni\uFFFDera':'Prima Junio Niñera',
    'Prima Fin de A\uFFFDo Ni\uFFFDera':'Prima Diciembre Niñera',
    'Prima Junio Ni\uFFFDera':'Prima Junio Niñera',
    'Prima Diciembre Ni\uFFFDera':'Prima Diciembre Niñera',
    'Peluquer\uFFFDa':'Peluquería','Depilaci\uFFFDn':'Depilación',
    'Droguer\uFFFDa':'Droguería','Citas m\uFFFDdicas':'Citas médicas',
    'Citas pedi\uFFFDtricas':'Citas pediátricas',
    'Seguro veh\uFFFDculo':'Seguro vehículo',
    'Impuestos veh\uFFFDculo':'Impuestos vehículo',
    'SOAT veh\uFFFDculo':'SOAT vehículo',
    'Servicio Dom\uFFFDstico':'Servicio Doméstico',
    'Seguro vehÃ­culo':'Seguro vehículo',
    'Impuestos vehÃ­culo':'Impuestos vehículo',
    'SOAT vehÃ­culo':'SOAT vehículo',
    'Medicina prepagadaJaime':'Medicina prepagada',
    'Impuestos vehiculoMay':'Impuestos vehículo'
  };
  let s = label.trim();
  s = s.replace(/Ã­/g,'í').replace(/Ã©/g,'é').replace(/Ã¡/g,'á')
       .replace(/Ã³/g,'ó').replace(/Ãº/g,'ú').replace(/Ã±/g,'ñ');
  if (EXACT[s])        s = EXACT[s];
  if (ITEM_RENAMES[s]) s = ITEM_RENAMES[s];
  return s;
}

// ── MIGRACIÓN DE CATEGORÍAS ───────────────────────────────────────────────────

function migrateCategories(data) {
  if (!data || !data.categories) return data;
  const plan = {
    'Seguros e Impuestos': {
      remove: ['Seguro vida / hogar','Seguro de vida / hogar','Impuesto vehículo','SOAT vehículo'],
      ensure: [
        { label:'Seguro de Vida',     fixed:true },
        { label:'Seguro de Hogar',    fixed:true },
        { label:'Seguro Vehículo',    fixed:true },
        { label:'SOAT',               fixed:true, months:[8] },
        { label:'Impuestos Vehículo', fixed:true, months:[4] },
        { label:'Impuesto Predial',   fixed:true, months:[3] }
      ]
    },
    'Alimentación': {
      remove: ['Restaurantes','Mercado'],
      ensure: [
        { label:'Frutas y Verduras', fixed:false },
        { label:'Aseo y Víveres',    fixed:false },
        { label:'Loncheras',         fixed:false }
      ]
    },
    'Transporte': {
      remove: ['Combustible / peajes','Gasolina'],
      ensure: [
        { label:'Combustible',             fixed:false },
        { label:'Transporte Público',      fixed:false },
        { label:'Peajes',                  fixed:false },
        { label:'Parqueaderos',            fixed:false },
        { label:'Mantenimiento Vehículo',  fixed:false },
        { label:'Cuota Crédito / Leasing', fixed:true  }
      ]
    },
    'Entretenimiento': {
      remove: [],
      ensure: [],
      rename: 'Entretenimiento y Salidas'
    },
    'Entretenimiento y Salidas': {
      remove: [],
      ensure: [
        { label:'Streaming',    fixed:true  },
        { label:'Restaurantes', fixed:false },
        { label:'Cine',         fixed:false },
        { label:'Salidas',      fixed:false },
        { label:'Viajes',       fixed:false },
        { label:'Vacaciones',   fixed:false }
      ]
    },
    'Educación': {
      remove: ['Colegios / universidades','Cuotas extras','Actividades extracurriculares'],
      ensure: [
        { label:'Universidad',                   fixed:true  },
        { label:'Colegio',                       fixed:true  },
        { label:'Jardín',                        fixed:true  },
        { label:'Matrícula',                     fixed:false },
        { label:'Actividades Extracurriculares', fixed:false }
      ]
    },
    'Servicio Doméstico': {
      remove: [
        'Salario Empleada','Salario Niñera','Salario empleada','Salario niñera',
        'Intereses Cesantías Empleada','Cesantías Empleada',
        'Prima Junio Empleada','Prima Diciembre Empleada',
        'Intereses Cesantías Niñera','Cesantías Niñera',
        'Prima Junio Niñera','Prima Diciembre Niñera',
        'Prima'
      ],
      ensure: [
        { label:'Salario',             fixed:true              },
        { label:'Prestaciones',        fixed:true              },
        { label:'Intereses Cesantías', fixed:true, months:[0]  },
        { label:'Cesantías',           fixed:true, months:[1]  },
        { label:'Prima Junio',         fixed:true, months:[5]  },
        { label:'Prima Diciembre',     fixed:true, months:[11] }
      ]
    },
    'Vivienda': {
      remove: ['Servicio doméstico','Hipoteca / Arriendo'],
      ensure: [
        { label:'Arriendo / Hipoteca', fixed:true  },
        { label:'Administración',      fixed:true  },
        { label:'Agua y Energía',      fixed:true  },
        { label:'Gas',                 fixed:true  },
        { label:'Internet',            fixed:true  },
        { label:'Telefonía',           fixed:false },
        { label:'Mantenimiento Hogar', fixed:false }
      ]
    },
    'Vestuario': {
      remove: ['Uniforme'],
      ensure: [
        { label:'Ropa',      fixed:false },
        { label:'Zapatos',   fixed:false },
        { label:'Uniformes', fixed:false }
      ]
    },
    'Salud y Belleza': {
      remove: ['Citas médicas','Cita médica','Citas pediátricas'],
      ensure: [
        { label:'Medicina Prepagada',  fixed:true  },
        { label:'Gimnasio',            fixed:true  },
        { label:'Droguería',           fixed:false },
        { label:'Cita Médica',         fixed:false },
        { label:'Cita Pediátrica',     fixed:false },
        { label:'Peluquería',          fixed:false },
        { label:'Servicios Estéticos', fixed:false }
      ]
    },
    'Ahorro': {
      remove: ['Ahorro mensual','Ahorro programado'],
      ensure: [
        { label:'Ahorro Programado', fixed:true  },
        { label:'Fondo Emergencia',  fixed:false }
      ]
    },
    'Mascotas': {
      remove: [],
      ensure: [
        { label:'Alimento',                  fixed:false },
        { label:'Veterinario',               fixed:false },
        { label:'Vacunas y desparasitación', fixed:false },
        { label:'Baño y peluquería',         fixed:false },
        { label:'Guardería / Paseador',      fixed:true  },
        { label:'Arena y accesorios',        fixed:false }
      ]
    },
    'Deudas': {
      remove: [],
      ensure: [{ label:'Tarjetas de Crédito', fixed:true }, { label:'Créditos', fixed:true }, { label:'Libranzas', fixed:true }]
    }
  };

  // Categorías nuevas en v2 — se agregan si el hogar no las tiene
  const newCats = [
    { name:'Vestuario', items:[
      { label:'Ropa',      value:0, budget:0, fixed:false },
      { label:'Zapatos',   value:0, budget:0, fixed:false },
      { label:'Uniformes', value:0, budget:0, fixed:false }
    ]},
    { name:'Regalos y Celebraciones', items:[
      { label:'Regalos',       value:0, budget:0, fixed:false },
      { label:'Celebraciones', value:0, budget:0, fixed:false }
    ]},
    { name:'Entretenimiento y Salidas', items:[
      { label:'Streaming',    value:0, budget:0, fixed:true  },
      { label:'Restaurantes', value:0, budget:0, fixed:false },
      { label:'Cine',         value:0, budget:0, fixed:false },
      { label:'Salidas',      value:0, budget:0, fixed:false },
      { label:'Viajes',       value:0, budget:0, fixed:false },
      { label:'Vacaciones',   value:0, budget:0, fixed:false }
    ]},
    // DA-31 — se agrega a todos los hogares; solo se ve con perfil.tieneMascotas === true
    { name:'Mascotas', items:[
      { label:'Alimento',                  value:0, budget:0, fixed:false },
      { label:'Veterinario',               value:0, budget:0, fixed:false },
      { label:'Vacunas y desparasitación', value:0, budget:0, fixed:false },
      { label:'Baño y peluquería',         value:0, budget:0, fixed:false },
      { label:'Guardería / Paseador',      value:0, budget:0, fixed:true  },
      { label:'Arena y accesorios',        value:0, budget:0, fixed:false }
    ]},
    // DA-44 — igual que Mascotas: solo se ve con perfil.tieneDeudas === true
    { name:'Deudas', items:[
      { label:'Tarjetas de Crédito',  value:0, budget:0, fixed:true },
      { label:'Créditos',             value:0, budget:0, fixed:true },
      { label:'Libranzas',            value:0, budget:0, fixed:true }
    ]}
  ];

  let changed = false;

  // Renombrar categoría Entretenimiento → Entretenimiento y Salidas
  data.categories = data.categories.map(c => {
    if (c.name === 'Entretenimiento') { changed = true; return { ...c, name: 'Entretenimiento y Salidas' }; }
    return c;
  });

  newCats.forEach(nc => {
    if (!data.categories.find(c => c.name === nc.name)) {
      data.categories.push(nc);
      changed = true;
    }
  });

  data.categories = data.categories.map(cat => {
    const mig = plan[cat.name];
    if (!mig) return cat;
    let items = cat.items.map(it => {
      if (ITEM_RENAMES[it.label]) { it = { ...it, label: ITEM_RENAMES[it.label] }; changed = true; }
      return it;
    }).filter(it => {
      if (!(mig.remove || []).includes(it.label)) return true;
      if ((it.value || 0) > 0 || (it.budget || 0) > 0) return true;
      changed = true; return false;
    });
    mig.ensure.forEach(newIt => {
      const exists = items.find(it => it.label === newIt.label);
      if (!exists) {
        items.push({ label:newIt.label, value:0, budget:0, fixed:newIt.fixed, ...(newIt.months ? { months:newIt.months } : {}) });
        changed = true;
      } else if (newIt.months && !exists.months) {
        exists.months = newIt.months; changed = true;
      }
    });
    items = normalizeCategoryItems({ items });
    return { ...cat, items };
  });
  return { data, changed };
}
