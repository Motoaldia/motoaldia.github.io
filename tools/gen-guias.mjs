// Guías de MotoAlDía (SEO). Lo usa tools/gen-motos.mjs: no se ejecuta solo.
// Datos: solo los verificados por Sara en fuente oficial (13-12-2026). Nada marcado «SIN VERIFICAR»
// y ningún importe de multa. Si cambias un dato, cita la fuente oficial en FUENTES.

const APP = 'https://motoaldia.es/?utm_source=guia';

const F = {
  rd920: ['Real Decreto 920/2017, de 23 de octubre, por el que se regula la ITV (texto consolidado, BOE)', 'https://boe.es/buscar/pdf/2017/BOE-A-2017-12841-consolidado.pdf'],
  adm: ['Inspección técnica de vehículos (ITV), administracion.gob.es', 'https://administracion.gob.es/pag_Home/Tu-espacio-europeo/derechos-obligaciones/ciudadanos/vehiculos/itv.html'],
  ley: ['Real Decreto Legislativo 6/2015, Ley de Tráfico (texto consolidado, BOE)', 'https://boe.es/buscar/epub/2015/BOE-A-2015-11722-consolidado.epub'],
  rd818: ['Real Decreto 818/2009, Reglamento General de Conductores (texto consolidado, BOE)', 'https://boe.es/buscar/pdf/2009/BOE-A-2009-9481-consolidado.pdf'],
  dgt: ['DGT: clases de permisos de conducir', 'https://www.dgt.es/nuestros-servicios/permisos-de-conducir/clases-de-permisos-de-conducir/'],
  nota: ['Interior/DGT: nota de prensa sobre los cursos del permiso A (3 de junio de 2025)', 'https://dgt.es/export/sites/web-DGT/.galleries/downloads/nota_prensa/20250603-Interior-mejora-la-formacion-de-los-conductores-con-una-nueva-regulacion-de-los-cursos-del-permiso-de-clase-A-y-de-conduccion-segura-y-eficiente-/nota-de-prensa.pdf'],
  b3: ['DGT: informe sobre la conducción de motocicletas con permiso B de más de 3 años', 'https://www.dgt.es/export/sites/web-DGT/.galleries/downloads/dgt-en-cifras/publicaciones/informes_siniestralidad/Conduccion-motocicletas-con-Permiso-B-3anos-antiguedad_v9_FINAL.pdf'],
};

export function buildGuias({ SITE, LASTMOD, esc, page, list, motos }) {
  const ext = (k) => `<a href="${esc(F[k][1])}" rel="noopener" target="_blank">${esc(F[k][0])}</a>`;
  const fuentes = keys => `<section aria-labelledby="s-fu"><h2 id="s-fu">Fuentes oficiales</h2>
<ul>${keys.map(k => `<li>${ext(k)}</li>`).join('')}</ul>
<p class="n">Datos comprobados en la fuente oficial el 13 de diciembre de 2026. Si la norma cambia, manda la fuente oficial.</p></section>`;
  const faqHTML = faq => `<section aria-labelledby="s-faq"><h2 id="s-faq">Preguntas frecuentes</h2>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}</section>`;
  const cta = (h, p) => `<section class="cta" aria-labelledby="s-cta"><h2 id="s-cta">${esc(h)}</h2>
<p>${esc(p)}</p><a class="btn" href="${APP}">Abrir MotoAlDía</a></section>`;

  function guia(g) {
    const canon = `${SITE}/guias/${g.slug}/`;
    const extraLd = [
      {
        '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.desc, inLanguage: 'es-ES',
        datePublished: g.published, dateModified: LASTMOD, mainEntityOfPage: canon, image: SITE + '/icon-512.png',
        author: { '@type': 'Organization', name: 'MotoAlDía', url: SITE + '/' },
        publisher: { '@type': 'Organization', name: 'MotoAlDía', url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/icon-512.png' } },
      },
      {
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ];
    const body = `<h1>${esc(g.h1)}</h1>
<p class="lead">${g.lead}</p>
${g.body}
${faqHTML(g.faq)}
${fuentes(g.fuentes)}
${g.cta}
<p class="n"><a href="/guias/">Ver todas las guías</a> · <a href="/motos/">Fichas de motos</a></p>`;
    return { rel: `guias/${g.slug}/index.html`, url: canon, title: g.title, desc: g.desc, h1: g.h1, intro: g.intro,
      html: page({ title: g.title, desc: g.desc, canon, crumbs: [['Inicio', SITE + '/'], ['Guías', SITE + '/guias/'], [g.h1, canon]], body, extraLd }) };
  }

  // ---------- Guía 1: ITV ----------
  const itv = guia({
    slug: 'itv-moto', published: '2026-12-13',
    h1: 'Cuándo pasa la ITV una moto (y un ciclomotor)',
    title: 'Cuándo pasa la ITV una moto (y un ciclomotor) | MotoAlDía',
    desc: 'Una moto pasa la primera ITV a los 4 años y después cada 2; un ciclomotor, a los 3 y luego cada 2. Qué llevar, la pegatina V-19, los puntos y las históricas.',
    intro: 'Primera ITV, cada cuánto se pasa, qué llevar, la pegatina y los puntos.',
    lead: '<b>Respuesta corta:</b> una moto pasa la primera ITV a los <b>4 años</b> de su primera matriculación y después <b>cada 2 años</b>. Un ciclomotor (el scooter de 50 cc), a los <b>3 años</b> y después también <b>cada 2 años</b>. Y así toda su vida: en las motos no pasa a ser anual con la edad.',
    body: `<section aria-labelledby="s-cal"><h2 id="s-cal">El calendario, de un vistazo</h2>
<div class="tw"><table><thead><tr><th scope="col">Vehículo</th><th scope="col">Primera ITV</th><th scope="col">Después</th></tr></thead><tbody>
<tr><td>Moto (y triciclos, cuatriciclos y quads)</td><td>A los 4 años</td><td>Cada 2 años</td></tr>
<tr><td>Ciclomotor</td><td>A los 3 años</td><td>Cada 2 años</td></tr>
<tr><td>Moto histórica</td><td colspan="2">Cada 4 años</td></tr>
<tr><td>Ciclomotor histórico</td><td colspan="2">Exento (puede pasarla de forma voluntaria)</td></tr>
<tr><td>Moto de autoescuela</td><td colspan="2">Exenta hasta los 2 años; anual de 2 a 5 años; cada 6 meses a partir de 5</td></tr>
</tbody></table></div>
<p class="n">Lo regula el Real Decreto 920/2017 (artículo 6).</p></section>
<section aria-labelledby="s-cuenta"><h2 id="s-cuenta">Desde cuándo se cuentan los años</h2>
<p>La antigüedad cuenta desde la <b>fecha de primera matriculación</b> (o puesta en servicio) que figura en el Registro de Vehículos de la DGT. Si compras una moto de segunda mano, mira esa fecha, no la de compra.</p>
<p>Cada vez que la pasas, la validez cuenta desde el <b>día en que salió favorable</b>.</p></section>
<section aria-labelledby="s-vieja"><h2 id="s-vieja">¿Y si la moto es vieja?</h2>
<p>Tranquilo: sigue siendo cada 2 años. Lo de pasar la ITV cada año a partir de los 10 años es solo para los turismos, no para motos ni ciclomotores.</p></section>
<section aria-labelledby="s-llevar"><h2 id="s-llevar">Qué llevar a la estación</h2>
<ul><li><b>El seguro obligatorio en vigor.</b> Hay que acreditarlo antes de cualquier inspección.</li>
<li><b>La tarjeta ITV</b> (ficha técnica) o el certificado de características. La estación también puede identificar la moto con los datos del Registro de Vehículos.</li></ul></section>
<section aria-labelledby="s-peg"><h2 id="s-peg">La pegatina (distintivo V-19)</h2>
<p>Si la moto pasa la ITV periódica, hay que ponerle el distintivo V-19. Las motos y los ciclomotores no están exentos; solo lo están los vehículos históricos.</p>
<p>Si te para la Guardia Civil o la policía, pueden pedirte el informe de la última inspección. La vigencia también se comprueba en el Registro de Vehículos.</p></section>
<section aria-labelledby="s-cad"><h2 id="s-cad">Si se te pasa la fecha</h2>
<p>Circular con la ITV caducada <b>no quita puntos</b>: no está en la lista de infracciones que restan puntos de la Ley de Tráfico. Pero sí se sanciona con multa. Y si la moto tiene deficiencias que supongan un riesgo especialmente grave, los agentes pueden inmovilizarla.</p>
<p>Lo más fácil es no llegar ahí: apunta la fecha en MotoAlDía y te avisa a tiempo.</p></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Aceite, neumáticos, mantenimiento y qué revisar de segunda mano de las motos más matriculadas:</p>
${list(motos.slice(0, 6))}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Cuándo pasa la primera ITV una moto nueva?', 'A los 4 años de su primera matriculación. Después, cada 2 años.'],
      ['¿Y un ciclomotor (scooter de 50 cc)?', 'A los 3 años de su primera matriculación. Después, cada 2 años.'],
      ['¿Las motos viejas tienen que pasar la ITV cada año?', 'No. Las motos y ciclomotores pasan la ITV cada 2 años, tengan los años que tengan. La ITV anual a partir de los 10 años es solo para turismos.'],
      ['¿Qué tengo que llevar a la ITV de la moto?', 'Hay que acreditar el seguro obligatorio, que es requisito previo. Lleva también la tarjeta ITV (ficha técnica), aunque la estación puede identificar la moto con los datos del Registro de Vehículos.'],
      ['¿Tengo que poner la pegatina de la ITV en la moto?', 'Sí. El distintivo V-19 es obligatorio para todo vehículo que pase la ITV periódica. Solo están exentos los históricos.'],
      ['¿Me quitan puntos por llevar la ITV caducada?', 'No. Esta infracción no está en la lista de las que restan puntos. Aun así, se sanciona con multa y, si la moto tiene deficiencias que supongan un riesgo grave, puede ser inmovilizada.'],
    ],
    fuentes: ['rd920', 'adm', 'ley'],
    cta: cta('Que no se te pase la ITV: MotoAlDía te avisa — gratis, sin registro', 'Apunta la fecha de matriculación y la de tu última ITV, y la app te recuerda la siguiente. También el seguro y las revisiones.'),
  });

  // ---------- Guía 2: carné A2 ----------
  const g = l => /^B|A1/.test(l) ? 'A1' : /A2/.test(l) ? 'A2' : 'A';
  const a2directo = motos.filter(m => m.lic === 'A2');
  const a2limitada = motos.filter(m => m.lic !== 'A2' && g(m.lic) === 'A2');
  const a1 = motos.filter(m => g(m.lic) === 'A1');
  const a2 = guia({
    slug: 'carne-a2-que-moto', published: '2026-12-13',
    h1: 'Qué moto puedo llevar con el carné A2 (y con A1 o el B)',
    title: 'Qué moto puedo llevar con el carné A2 (y con A1 o el B)',
    desc: 'Con el A2 llevas motos de hasta 35 kW y 0,2 kW/kg, también limitadas. Qué permiten el AM y el A1, la 125 con el B de más de 3 años y cómo pasar del A2 al A.',
    intro: 'Qué permite cada carné de moto, las motos limitadas, la 125 con el B y el paso al A.',
    lead: '<b>Respuesta corta:</b> con el A2 puedes llevar motos de hasta <b>35 kW</b> (algo menos de 47 CV) y con una relación potencia/peso de <b>0,2 kW/kg</b> como máximo. Vale también una moto más potente limitada, siempre que la versión original no tenga más del doble de potencia (70 kW como máximo). Y con el A2 llevas todo lo del A1 y el AM.',
    body: `<section aria-labelledby="s-tabla"><h2 id="s-tabla">Cada carné de moto, de un vistazo</h2>
<div class="tw"><table><thead><tr><th scope="col">Permiso</th><th scope="col">Edad mínima</th><th scope="col">Qué puedes llevar</th></tr></thead><tbody>
<tr><td>AM</td><td>15 años</td><td>Ciclomotores de dos o tres ruedas (hasta 50 cc, según la DGT) y cuatriciclos ligeros</td></tr>
<tr><td>A1</td><td>16 años</td><td>Motos de hasta 125 cm³, 11 kW (unos 15 CV) y 0,1 kW/kg; triciclos de motor de hasta 15 kW</td></tr>
<tr><td>A2</td><td>18 años</td><td>Motos de hasta 35 kW (algo menos de 47 CV) y 0,2 kW/kg; si está limitada, la original no puede tener más del doble de potencia</td></tr>
<tr><td>A</td><td>20 años</td><td>Cualquier moto y triciclo de motor (hasta los 21 años, triciclos de no más de 15 kW)</td></tr>
<tr><td>B de más de 3 años</td><td>—</td><td>Motos de la clase A1, solo dentro de España</td></tr>
</tbody></table></div>
<p class="n">Lo regula el Reglamento General de Conductores (Real Decreto 818/2009, artículo 4.2). Los permisos se incluyen unos a otros: el A2 incluye el A1 y el AM; el A incluye el A2, el A1 y el AM; el A1 incluye el AM.</p></section>
<section aria-labelledby="s-lim"><h2 id="s-lim">Motos limitadas para el A2</h2>
<p>Muchas motos de más potencia tienen versión para el A2. Se pueden llevar si, una vez limitada, la moto no pasa de 35 kW ni de 0,2 kW/kg, y si la versión original no tiene más del doble de potencia, es decir, 70 kW como máximo.</p>
<p>Para sacarte el A2 tienes que superar una prueba de control de aptitudes y comportamientos.</p></section>
<section aria-labelledby="s-b3"><h2 id="s-b3">La 125 con el carné de coche</h2>
<p>Si tienes el permiso B desde hace <b>más de 3 años</b>, puedes llevar motos de la clase A1 (hasta 125 cm³, 11 kW y 0,1 kW/kg). Es automático: no tienes que hacer ningún examen.</p>
<p>Ojo con los viajes: esa habilitación <b>solo vale dentro de España</b>. Para conducir la 125 en el extranjero necesitas el A1 o un permiso superior.</p></section>
<section aria-labelledby="s-a"><h2 id="s-a">Del A2 al A</h2>
<p>El permiso A solo se da a quien tiene el <b>A2 en vigor desde hace al menos 2 años</b>. Además, hay que superar una formación; no hay examen.</p>
<p>Desde el 1 de julio de 2025, esa formación es un curso de acceso con:</p>
<ul><li>3 horas de teoría (pueden ser en línea).</li><li>2 horas en circuito cerrado.</li><li>4 horas en vías abiertas, 2 de ellas en carretera convencional.</li></ul>
<p>Durante el curso el airbag es obligatorio. Cuando lo superas, el centro lo acredita y pides el A a la DGT.</p></section>
<section aria-labelledby="s-fa2"><h2 id="s-fa2">Fichas de motos para el A2</h2>
<p>Motos que, según su ficha en MotoAlDía, se llevan con el A2 tal cual:</p>
${list(a2directo)}
<p>Motos que tienen versión limitada para el A2 (pregunta por ella al comprar y mira la ficha técnica de tu unidad):</p>
${list(a2limitada)}</section>
<section aria-labelledby="s-fa1"><h2 id="s-fa1">Fichas de 125 (A1 o B de más de 3 años)</h2>
${list(a1)}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Qué moto puedo llevar con el A2?', 'Una de hasta 35 kW (algo menos de 47 CV) y con una relación potencia/peso de 0,2 kW/kg como máximo. Con el A2 también puedes llevar todo lo del A1 y del AM.'],
      ['¿Puedo llevar una moto grande limitada con el A2?', 'Sí, siempre que, una vez limitada, no pase de 35 kW ni de 0,2 kW/kg, y que la versión original no tenga más del doble de potencia (es decir, 70 kW como máximo).'],
      ['¿A qué edad puedo sacarme cada carné de moto?', 'AM, a los 15 años; A1, a los 16; A2, a los 18; A, a los 20.'],
      ['¿Cuánto tiempo tengo que tener el A2 para pasar al A?', 'Al menos 2 años. Luego haces un curso de acceso (3 h de teoría, 2 h en circuito y 4 h en vías abiertas) y, una vez superado, pides el A a la DGT. No hay examen.'],
      ['¿Puedo conducir una 125 con el carné de coche?', 'Sí, si tienes el permiso B desde hace más de 3 años. Vale para motos de la clase A1 (hasta 125 cm³, 11 kW y 0,1 kW/kg) y no tienes que hacer ningún examen.'],
      ['¿Puedo ir de viaje al extranjero en mi 125 con el carné B?', 'No. Esa habilitación solo vale dentro de España. Fuera necesitas el A1 o un permiso superior.'],
    ],
    fuentes: ['rd818', 'dgt', 'nota', 'b3'],
    cta: cta('Lleva el mantenimiento de tu primera moto en MotoAlDía — gratis, sin registro', 'Avisos de ITV, seguro y revisiones, y el historial de tu moto en el móvil.'),
  });

  const guias = [itv, a2];

  // ---------- Índice ----------
  const t = 'Guías para moteros: ITV, carnés y más | MotoAlDía';
  const d = 'Guías claras para el motero novato: cuándo pasa la ITV una moto o un ciclomotor y qué moto puedes llevar con el carné A2, el A1 o el B. Con fuentes oficiales.';
  const canon = SITE + '/guias/';
  const body = `<h1>Guías para moteros</h1>
<p>Lo que necesitas saber, explicado sin agobios y con la fuente oficial al lado.</p>
<section aria-labelledby="s-l"><h2 id="s-l">Guías</h2><ul class="ls">${guias.map(x => `<li><a href="${x.url.replace(SITE, '')}">${esc(x.h1)}<span>${esc(x.intro)}</span></a></li>`).join('')}</ul></section>
<section aria-labelledby="s-m"><h2 id="s-m">Fichas de motos</h2><p>Aceite, neumáticos y mantenimiento de las motos más matriculadas en España: <a href="/motos/">ver todas las fichas</a>.</p></section>
${cta('Lleva el mantenimiento de tu moto en MotoAlDía — gratis, sin registro', 'Avisos de ITV, seguro y revisiones, y el historial de tu moto en el móvil.')}`;
  const index = { rel: 'guias/index.html', url: canon, title: t, desc: d,
    html: page({ title: t, desc: d, canon, crumbs: [['Inicio', SITE + '/'], ['Guías', canon]], body }) };

  return [index, ...guias];
}
