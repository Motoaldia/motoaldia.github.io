// Guías de MotoAlDía (SEO). Lo usa tools/gen-motos.mjs: no se ejecuta solo.
// Datos: solo los verificados en fuente oficial (ITV y carnés: 13-12-2026; rodaje: 14-12-2026; presión, invernaje y aceite: 15-12-2026).
// Nada marcado «SIN VERIFICAR» y ningún importe de multa. Si cambias un dato, cita la fuente oficial en F.
// Cada guía lleva su fecha de comprobación (`checked`) y su fecha de cambio (`modified`, para el sitemap).

const APP = 'https://motoaldia.es/?utm_source=guia';

const F = {
  rd920: ['Real Decreto 920/2017, de 23 de octubre, por el que se regula la ITV (texto consolidado, BOE)', 'https://boe.es/buscar/pdf/2017/BOE-A-2017-12841-consolidado.pdf'],
  adm: ['Inspección técnica de vehículos (ITV), administracion.gob.es', 'https://administracion.gob.es/pag_Home/Tu-espacio-europeo/derechos-obligaciones/ciudadanos/vehiculos/itv.html'],
  ley: ['Real Decreto Legislativo 6/2015, Ley de Tráfico (texto consolidado, BOE)', 'https://boe.es/buscar/epub/2015/BOE-A-2015-11722-consolidado.epub'],
  rd818: ['Real Decreto 818/2009, Reglamento General de Conductores (texto consolidado, BOE)', 'https://boe.es/buscar/pdf/2009/BOE-A-2009-9481-consolidado.pdf'],
  dgt: ['DGT: clases de permisos de conducir', 'https://www.dgt.es/nuestros-servicios/permisos-de-conducir/clases-de-permisos-de-conducir/'],
  nota: ['Interior/DGT: nota de prensa sobre los cursos del permiso A (3 de junio de 2025)', 'https://dgt.es/export/sites/web-DGT/.galleries/downloads/nota_prensa/20250603-Interior-mejora-la-formacion-de-los-conductores-con-una-nueva-regulacion-de-los-cursos-del-permiso-de-clase-A-y-de-conduccion-segura-y-eficiente-/nota-de-prensa.pdf'],
  b3: ['DGT: informe sobre la conducción de motocicletas con permiso B de más de 3 años', 'https://www.dgt.es/export/sites/web-DGT/.galleries/downloads/dgt-en-cifras/publicaciones/informes_siniestralidad/Conduccion-motocicletas-con-Permiso-B-3anos-antiguedad_v9_FINAL.pdf'],
  // Rodaje (manuales oficiales; páginas = numeración impresa del manual)
  hpcx: ['Honda España: manual del propietario PCX125 (WW125/A, 2024), en español', 'https://motos.honda.es/wp-content/uploads/manuales/WW125A_OM_35K1YC20_spa_WEB.pdf'],
  hforza: ['Honda: manual del propietario Forza 350 (2021), edición europea en inglés, alojado por el distribuidor de Honda en Rumanía', 'https://honda-moto.ro/wp-content/uploads/OM_Forza350_2021_EN.pdf'],
  yx400: ['Yamaha: manual del propietario XMAX 400 ABS (YP400RA, 2018), en español', 'https://cdn2.yamaha-motor.eu/prod/owner-manuals/Scooters/PBL1F8199S1S.pdf'],
  yx300: ['Yamaha: manual del propietario XMAX 250/300 Tech Max (2023), en español', 'https://cdn2.yamaha-motor.eu/prod/owner-manuals/Scooters/PBMKF8199SAS.pdf'],
  kag: ['Kymco Italia: manual del propietario Agility S 125i/150i/200 (2023), en italiano', 'https://kymco.it/media/schede/allegati/AGILITY%20S%20125i%20E5/manuale.pdf'],
  pmant: ['Piaggio España: mantenimiento programado', 'https://www.piaggio.com/es_ES/servicios-posventa/mantenimiento-programado/'],
  // Presión de neumáticos
  michUK: ['Michelin Reino Unido: preguntas frecuentes sobre neumáticos de moto (en inglés)', 'https://michelin.co.uk/faq-motorbike'],
  michCA: ['Michelin Canadá: cómo comprobar la presión de los neumáticos de moto (en inglés)', 'https://www.michelin.ca/en/motorcycle/tips-and-advice/advice-motorcycle/tips-to-take-care-of-motorcycle-tires/check-your-tire-pressure'],
  rgv: ['Real Decreto 2822/1998, Reglamento General de Vehículos (texto consolidado, BOE): artículo 12 y anexo VII', 'https://boe.es/buscar/pdf/1999/BOE-A-1999-1826-consolidado.pdf'],
  // Invernaje y seguro
  hcb125: ['Honda España: manual del propietario CB125R (CBF125NA, 2018), en español', 'https://motos.honda.es/wp-content/uploads/manuales/2018CB125R-35K98B000.pdf'],
  lrc: ['Real Decreto Legislativo 8/2004, Ley sobre responsabilidad civil y seguro en la circulación de vehículos a motor (texto consolidado, BOE): artículo 2', 'https://www.boe.es/buscar/act.php?id=BOE-A-2004-18911'],
  baja: ['DGT: baja temporal de un vehículo', 'https://www.dgt.es/nuestros-servicios/tu-vehiculo/no-vas-a-usar-tu-vehiculo/baja-temporal/'],
  // Aceite
  yr125: ['Yamaha: manual del propietario YZF-R125 (YZF125-A, 2021), en español', 'https://cdn2.yamaha-motor.eu/prod/owner-manuals/Motorcycles/PB5GF8199S2S.pdf'],
  ymt07: ['Yamaha: manual del propietario MT-07 (septiembre de 2014), edición europea en inglés', 'https://cdn.yamaha-motor.eu/owner-manuals/Motorcycles/P1WS28199E2E.PDF'],
  fuchs: ['Fuchs (fabricante de lubricantes): la norma JASO (en inglés)', 'https://www.fuchs.com/es/en/products/product-program/automotive-lubricants/automotive-news/jaso/'],
  rd679: ['Real Decreto 679/2006, gestión de los aceites industriales usados (texto consolidado, BOE): artículos 5 y 6', 'https://www.boe.es/buscar/pdf/2006/BOE-A-2006-9832-consolidado.pdf'],
  plimpio: ['Ministerio para la Transición Ecológica: glosario de residuos (punto limpio y aceites usados)', 'https://www.miteco.gob.es/es/calidad-y-evaluacion-ambiental/temas/prevencion-y-gestion-residuos/flujos/domesticos/gestion/terminologia.html'],
};

export function buildGuias({ SITE, LASTMOD, esc, page, list, motos, amazonSearch }) {
  const ext = (k) => `<a href="${esc(F[k][1])}" rel="noopener" target="_blank">${esc(F[k][0])}</a>`;
  const fuentes = (keys, nota) => `<section aria-labelledby="s-fu"><h2 id="s-fu">Fuentes oficiales</h2>
<ul>${keys.map(k => `<li>${ext(k)}</li>`).join('')}</ul>
<p class="n">${esc(nota)}</p></section>`;
  const byModel = new Map(motos.map(m => [m.id, m]));
  const pick = ids => ids.map(id => byModel.get(id)).filter(Boolean);
  const faqHTML = faq => `<section aria-labelledby="s-faq"><h2 id="s-faq">Preguntas frecuentes</h2>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join('\n')}</section>`;
  const cta = (h, p) => `<section class="cta" aria-labelledby="s-cta"><h2 id="s-cta">${esc(h)}</h2>
<p>${esc(p)}</p><a class="btn" href="${APP}">Abrir MotoAlDía</a></section>`;

  function guia(g) {
    const canon = `${SITE}/guias/${g.slug}/`;
    const extraLd = [
      {
        '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.desc, inLanguage: 'es-ES',
        datePublished: g.published, dateModified: g.modified || LASTMOD, mainEntityOfPage: canon, image: SITE + '/icon-512.png',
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
${fuentes(g.fuentes, g.fuentesNota || `Datos comprobados en la fuente oficial el ${g.checked}. Si la norma cambia, manda la fuente oficial.`)}
${g.cta}
<p class="n"><a href="/guias/">Ver todas las guías</a> · <a href="/motos/">Fichas de motos</a></p>`;
    return { rel: `guias/${g.slug}/index.html`, url: canon, lastmod: g.modified || LASTMOD, title: g.title, desc: g.desc, h1: g.h1, intro: g.intro,
      html: page({ title: g.title, desc: g.desc, canon, crumbs: [['Inicio', SITE + '/'], ['Guías', SITE + '/guias/'], [g.h1, canon]], body, extraLd }) };
  }

  // ---------- Guía 1: ITV ----------
  const itv = guia({
    slug: 'itv-moto', published: '2026-12-13', checked: '13 de diciembre de 2026',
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
    slug: 'carne-a2-que-moto', published: '2026-12-13', checked: '13 de diciembre de 2026',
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

  // ---------- Guía 3: rodaje ----------
  // Datos de los manuales oficiales leídos (14-12-2026). Páginas: numeración impresa.
  const src = (k, pag) => `<br><a class="n" href="${esc(F[k][1])}" rel="noopener" target="_blank">Manual, ${esc(pag)}</a>`;
  const oilAmz = amazonSearch ? amazonSearch('aceite moto 4 tiempos') : '';
  const affOil = /[?&]tag=motoaldia-21(&|$)/.test(oilAmz) ? `<h3>Aceite para el primer cambio</h3>
<p>Si te lo cambias tú o quieres tenerlo a mano para rellenar, compra el que pide tu manual: misma viscosidad (por ejemplo, 10W-30) y misma norma (por ejemplo, JASO MB). No vale cualquiera.</p>
<p class="aff"><a class="btn o2" href="${esc(oilAmz)}" target="_blank" rel="sponsored noopener" data-aff="Amazon" data-cat="aceite">Buscar aceite de moto 4 tiempos en Amazon</a></p>
<p class="n">Enlace de afiliado: si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>` : '';
  const rodaje = guia({
    slug: 'rodaje-moto-nueva', published: '2026-12-14', modified: '2026-12-14', checked: '14 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en los manuales oficiales el 14 de diciembre de 2026. Las páginas son las impresas en cada manual. Si el manual de tu moto dice otra cosa, manda tu manual.',
    h1: 'Rodaje de una moto nueva: qué dice cada fabricante',
    title: 'Rodaje de una moto nueva: cuántos km y qué hacer | MotoAlDía',
    desc: 'El rodaje de una moto nueva dura entre 500 y 1.600 km según el fabricante. Qué dicen Honda, Yamaha y Kymco, qué es común y cuándo es la primera revisión.',
    intro: 'Cuántos kilómetros dura, qué evitar y cuándo toca la primera revisión.',
    lead: '<b>Respuesta corta:</b> los primeros kilómetros, ve suave: nada de abrir el gas a fondo de golpe ni de acelerones o frenazos bruscos. En los manuales que hemos leído, el rodaje dura entre <b>500 y 1.600 km</b> (Honda 500, Kymco 1.000 y Yamaha 1.600) y la <b>primera revisión</b>, con cambio de aceite, llega pronto: entre los <b>300 y los 1.000 km</b>. Los límites exactos cambian incluso entre modelos de la misma marca, así que manda el manual de tu moto.',
    body: `<section aria-labelledby="s-fab"><h2 id="s-fab">Qué dice cada fabricante</h2>
<div class="tw"><table><thead><tr><th scope="col">Manual</th><th scope="col">Rodaje</th><th scope="col">Primera revisión</th></tr></thead><tbody>
<tr><td>Honda PCX125 (2024) y Forza 350 (2021)${src('hpcx', 'PCX125, p. 12 y 27')}${src('hforza', 'Forza 350, p. 12 y 31')}</td><td>500 km</td><td>1.000 km (primer aviso de cambio de aceite)</td></tr>
<tr><td>Yamaha XMAX 400 ABS (2018)${src('yx400', 'p. 6-5 y 6-6')}</td><td>1.600 km</td><td>1.000 km: aceite del motor, aceite de la transmisión final y filtro</td></tr>
<tr><td>Yamaha XMAX 250/300 Tech Max (2023)${src('yx300', 'p. 7-1 y 8-3')}</td><td>1.600 km</td><td>1.000 km (primera columna de la tabla de mantenimiento)</td></tr>
<tr><td>Kymco Agility S 125 (2023, Kymco Italia)${src('kag', 'p. 52, 66 y 81')}</td><td>1.000 km</td><td>300 km o el primer mes, con cambio de aceite</td></tr>
</tbody></table></div>
<h3>Cómo ir durante el rodaje, según cada manual</h3>
<ul><li><b>Honda (PCX125 y Forza 350), primeros 500 km:</b> no arrancar con el acelerador a fondo, evitar aceleraciones y frenadas bruscas y conducir con prudencia. No da revoluciones ni velocidad máxima.</li>
<li><b>Yamaha XMAX 400:</b> de 0 a 1.000 km, no más de 4.000 r/min de forma prolongada; de 1.000 a 1.600 km, no más de 6.000 r/min. Después, uso normal.</li>
<li><b>Yamaha XMAX 250/300:</b> de 0 a 1.000 km, no más de 4.500 r/min de forma prolongada; de 1.000 a 1.600 km, no más de 5.400 r/min. Después, uso normal.</li>
<li><b>Kymco Agility S 125:</b> hasta 500 km, no más de 1/2 de acelerador y sin trayectos largos a alta velocidad ni cuestas, sobre todo con pasajero; de 500 a 1.000 km, no más de 2/3. Después, sube la velocidad poco a poco.</li></ul>
<p class="n">Son los manuales oficiales que hemos podido leer. El de la Forza 350 es la edición europea de 2021, en inglés. El de Kymco es de Kymco Italia, en italiano: no hemos encontrado uno de Kymco España publicado en la web.</p></section>
<section aria-labelledby="s-comun"><h2 id="s-comun">Lo que es común (y lo que cambia)</h2>
<p>En todos los manuales se repite lo mismo:</p>
<ul><li><b>Ve progresivo.</b> Nada de abrir el gas a fondo de golpe.</li>
<li><b>Sin brusquedades.</b> Evita los acelerones y los frenazos fuertes.</li>
<li><b>Revisión temprana.</b> El primer servicio, con cambio de aceite, llega muy pronto: entre los 300 y los 1.000 km.</li></ul>
<p>Lo que cambia de una marca a otra:</p>
<ul><li><b>Cuánto dura:</b> 500 km en Honda, 1.000 km en Kymco y 1.600 km en Yamaha.</li>
<li><b>Cómo se marca el límite:</b> Honda da pautas generales, Yamaha fija revoluciones máximas y Kymco, cuánto abrir el acelerador.</li>
<li><b>Cuándo es la primera revisión:</b> a los 300 km o el primer mes en Kymco; a los 1.000 km en Honda y Yamaha.</li></ul>
<p>Un detalle de Kymco: durante el rodaje el motor puede gastar algo más de aceite, así que su manual pide mirar el nivel más a menudo.</p></section>
<section aria-labelledby="s-rev"><h2 id="s-rev">La primera revisión: no te la saltes</h2>
<p>Llega enseguida. En la Kymco Agility S 125, a los <b>300 km o el primer mes</b>, con cambio de aceite. En las Honda y las Yamaha que hemos revisado, a los <b>1.000 km</b>: en la XMAX 400 se cambian el aceite del motor, el de la transmisión final y el filtro de aceite.</p>
<p>En la Honda PCX125, el aviso de cambio de aceite del cuadro salta por primera vez a los 1.000 km y, después, a los 6.000 km desde que se pone a cero.</p>
<p>Si vas al concesionario, pide cita antes de llegar a esos kilómetros. Y apunta la fecha en MotoAlDía para que no se te pase.</p>
${affOil}</section>
<section aria-labelledby="s-man"><h2 id="s-man">Mira siempre el manual de tu moto</h2>
<p>Yamaha lo resume así en su manual: «No existe un periodo más importante para la vida del motor que el comprendido entre 0 y 1600 km». Esta guía te da una idea, pero las cifras de tu moto están en su manual. Hasta dentro de la misma marca cambian: la Yamaha XMAX 400 pide no pasar de 4.000 y 6.000 r/min, y la XMAX 250/300, de 4.500 y 5.400 r/min.</p>
<p>Busca en el índice del manual la palabra «rodaje» y la tabla de mantenimiento. Si no lo tienes, pídelo en el concesionario. Algunas marcas lo publican en su web; otras, como Piaggio, remiten al libro de uso y mantenimiento de cada moto.</p></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Aceite, neumáticos y mantenimiento de algunos scooters muy matriculados:</p>
${list(pick(['honda-pcx125', 'honda-forza350', 'kymco-agilitys125', 'yamaha-xmax125', 'yamaha-nmax125', 'honda-forza125']))}
<p class="n">Ojo: la tabla de arriba usa los manuales de la XMAX 400 y la XMAX 250/300, no el de la XMAX 125. <a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Cuántos kilómetros dura el rodaje de una moto nueva?', 'Depende del fabricante y del modelo. En los manuales que hemos revisado: 500 km en Honda (PCX125 y Forza 350), 1.000 km en Kymco (Agility S 125) y 1.600 km en Yamaha (XMAX 400 y XMAX 250/300). Mira el manual de tu moto.'],
      ['¿Qué no debo hacer durante el rodaje?', 'Abrir el gas a fondo de golpe, dar acelerones o frenazos bruscos y llevar el motor mucho rato alto de vueltas. Algunas marcas lo concretan: Yamaha fija revoluciones máximas y Kymco, cuánto abrir el acelerador.'],
      ['¿A cuántas revoluciones puedo ir en el rodaje?', 'Lo dice tu manual. Por ejemplo, la Yamaha XMAX 400 pide no pasar de forma prolongada de 4.000 r/min hasta los 1.000 km y de 6.000 r/min hasta los 1.600 km; la XMAX 250/300, de 4.500 y 5.400 r/min. Honda no da una cifra de revoluciones en la PCX125 ni en la Forza 350.'],
      ['¿Cuándo es la primera revisión de una moto nueva?', 'Pronto: a los 300 km o el primer mes en la Kymco Agility S 125, y a los 1.000 km en las Honda y Yamaha revisadas. Mira en tu manual qué incluye; en las Honda y en la XMAX 400 trae cambio de aceite.'],
      ['¿La moto gasta más aceite durante el rodaje?', 'Puede pasar. El manual de la Kymco Agility S 125 avisa de que en el rodaje el consumo de aceite puede ser mayor y pide vigilar el nivel más a menudo.'],
    ],
    fuentes: ['hpcx', 'hforza', 'yx400', 'yx300', 'kag', 'pmant'],
    cta: cta('Que no se te pase la primera revisión: MotoAlDía te avisa — gratis, sin registro', 'Apunta la fecha de tu primera revisión y la app te la recuerda. También la ITV y el seguro.'),
  });

  // ---------- Guía 4: presión de los neumáticos ----------
  // Presiones leídas en los manuales oficiales (15-12-2026). Páginas: numeración impresa.
  // Sin mínimo legal de dibujo para motos: el anexo VII del RGV solo da cifras para categorías M, N y O.
  const amzBtn = (q, txt, o2, cat = 'neum') => {
    const u = amazonSearch ? amazonSearch(q) : '';
    return /[?&]tag=motoaldia-21(&|$)/.test(u) ? `<a class="btn${o2 ? ' o2' : ''}" href="${esc(u)}" target="_blank" rel="sponsored noopener" data-aff="Amazon" data-cat="${cat}">${esc(txt)}</a>` : '';
  };
  const gaugeBtns = amzBtn('manometro digital presion neumaticos moto', 'Buscar manómetro en Amazon', true) + amzBtn('inflador portatil neumaticos moto', 'Buscar inflador portátil en Amazon', true);
  const affGauge = gaugeBtns ? `<h3>Para medirla en casa</h3>
<p>Con un manómetro la mides en frío, sin tener que rodar hasta la gasolinera. Un inflador portátil te permite, además, añadir el aire que falte. Comprueba que sirve para la válvula de tu moto y que marca en la unidad de tu manual (bar, kPa o psi).</p>
<p class="aff">${gaugeBtns}</p>
<p class="n">Enlace de afiliado: si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>` : '';
  const presion = guia({
    slug: 'presion-neumaticos-moto', published: '2026-12-15', modified: '2026-12-15', checked: '15 de diciembre de 2026',
    fuentesNota: 'Presiones y consejos comprobados en los manuales y en las webs de los fabricantes el 15 de diciembre de 2026. Las páginas son las impresas en cada manual. Si el manual de tu moto dice otra cosa, manda tu manual.',
    h1: 'Presión de los neumáticos de la moto',
    title: 'Presión de los neumáticos de la moto: guía | MotoAlDía',
    desc: 'Dónde mirar la presión de los neumáticos de tu moto, cómo medirla en frío, cada cuánto, qué cambia con pasajero y ejemplos de Honda, Yamaha y Kymco.',
    intro: 'Dónde mirarla, cómo medirla en frío, cada cuánto y qué cambia con pasajero.',
    lead: '<b>Respuesta corta:</b> la presión correcta es la que dice <b>el manual de tu moto o su pegatina</b>, no la máxima que pone en el flanco del neumático. Mídela <b>en frío</b> y mírala a menudo: Honda pide hacerlo al menos una vez al mes y Michelin, cada dos semanas. No hay una cifra que valga para todas las motos, y en muchas cambia si llevas pasajero.',
    body: `<section aria-labelledby="s-donde"><h2 id="s-donde">Dónde se mira la presión correcta</h2>
<ul><li><b>En el manual de la moto.</b> Busca «presión de los neumáticos» en el índice o en la tabla de especificaciones.</li>
<li><b>En la pegatina de la moto,</b> si la lleva. En la Honda PCX125, por ejemplo, la etiqueta de los neumáticos trae la presión en frío para ir solo y con pasajero.</li></ul>
<p><b>La cifra del flanco no es la tuya.</b> El máximo grabado en el neumático indica lo que aguanta con la carga máxima, no la presión a la que debes rodar. Michelin avisa de que no hay que usarlo como presión de uso en carretera.</p>
<p class="n">Fuentes: ${ext('michUK')} y ${ext('michCA')}.</p></section>
<section aria-labelledby="s-ej"><h2 id="s-ej">Ejemplos de manuales oficiales</h2>
<p>Presión en frío, en bar: <b>delante / detrás</b>.</p>
<div class="tw"><table><thead><tr><th scope="col">Moto</th><th scope="col">Solo</th><th scope="col">Con pasajero</th></tr></thead><tbody>
<tr><td>Honda PCX125 (2024)${src('hpcx', 'p. 9 y 161')}</td><td>2,00 /&nbsp;2,25</td><td>2,00 /&nbsp;2,50</td></tr>
<tr><td>Honda Forza 350 (2021)${src('hforza', 'p. 9 y 150')}</td><td>2,00 /&nbsp;2,25</td><td>2,00 /&nbsp;2,25</td></tr>
<tr><td>Yamaha XMAX 250/300 Tech Max (2023)${src('yx300', 'p. 8-19')}</td><td>2,00 /&nbsp;2,25</td><td>2,00 /&nbsp;2,25</td></tr>
<tr><td>Kymco Agility S 125 (2023, Kymco Italia)${src('kag', 'p. 64')}</td><td>1,50 /&nbsp;2,00</td><td>1,75 /&nbsp;2,25</td></tr>
</tbody></table></div>
<p class="n">Honda y Yamaha la dan en kPa: 100 kPa son 1 bar. Son ejemplos de esos modelos y años: no los uses para otra moto, aunque se parezca. El manual de la Forza 350 es la edición europea en inglés y el de Kymco, de Kymco Italia.</p></section>
<section aria-labelledby="s-frio"><h2 id="s-frio">Mídela siempre en frío</h2>
<p>Al rodar, el neumático se calienta y la presión sube. Por eso las cifras del manual son en frío. Para Michelin, está frío si la moto lleva <b>al menos 2 horas parada</b> (en sus preguntas frecuentes habla de 3 horas, o de menos de 5 km a baja velocidad).</p>
<p><b>No quites aire a un neumático caliente</b> para que cuadre con el manual: cuando se enfríe, se quedará bajo.</p>
<p class="n">Fuentes: ${ext('michCA')} y ${ext('michUK')}.</p></section>
<section aria-labelledby="s-cada"><h2 id="s-cada">Cada cuánto se mira</h2>
<p>No todos dicen lo mismo:</p>
<ul><li><b>Honda</b> (PCX125 y Forza 350): al menos una vez al mes, o cuando veas el neumático bajo.${src('hpcx', 'PCX125, p. 97')}${src('hforza', 'Forza 350, p. 89')}</li>
<li><b>Yamaha</b> (XMAX 250/300): antes de cada uso.${src('yx300', 'p. 8-18')}</li>
<li><b>Michelin:</b> cada dos semanas, y más a menudo en viajes largos.<br><a class="n" href="${esc(F.michUK[1])}" rel="noopener" target="_blank">Michelin, preguntas frecuentes</a></li></ul>
<p>Si quieres algo fácil de recordar: cada dos semanas y siempre antes de un viaje. Si tu manual pide más, hazle caso.</p></section>
<section aria-labelledby="s-carga"><h2 id="s-carga">Con pasajero o equipaje</h2>
<p>Mira si tu manual da otra cifra para ir con pasajero. En la PCX125 solo sube la rueda trasera; en la Agility S 125 suben las dos; en la Forza 350 y en la XMAX 250/300 no cambia ninguna.</p>
<p>Si la cambias para ir acompañado, vuelve a la de ir solo después. Y no pases de la carga máxima de tu moto: en la PCX125 son 180 kg, con piloto, pasajero, equipaje y accesorios.${src('hpcx', 'p. 160')}</p></section>
<section aria-labelledby="s-sen"><h2 id="s-sen">Señales de que algo no va bien</h2>
<ul><li><b>Presión baja:</b> la moto va torpe e imprecisa y agarra menos en las curvas. El neumático se gasta antes y de forma irregular, y puede dañarse sin remedio.</li>
<li><b>Presión alta:</b> la moto va dura y nerviosa, y también pierde agarre.</li></ul>
<p>A simple vista no siempre se nota: lo fiable es el manómetro. Si una rueda pierde aire una y otra vez, busca un clavo, un corte o un bulto, y llévala al taller.</p>
<p class="n">Fuentes: ${ext('michCA')} y ${ext('michUK')}.</p></section>
<section aria-labelledby="s-paso"><h2 id="s-paso">Cómo inflar, paso a paso</h2>
<ol><li>Mira en el manual o en la pegatina la presión de cada rueda: la de delante y la de detrás suelen ser distintas.</li>
<li>Con la moto parada y los neumáticos fríos, quita el tapón de la válvula.</li>
<li>Encaja el manómetro recto en la válvula y lee la cifra. Si oyes que se escapa aire, recolócalo.</li>
<li>Si falta, añade aire poco a poco y vuelve a medir. Si sobra y la rueda está fría, suelta un poco.</li>
<li>Pon otra vez el tapón de la válvula.</li>
<li>Repite con la otra rueda y, de paso, busca clavos, cortes o bultos.</li></ol>
<p class="n">¿Vas a la gasolinera? Ve a una cercana y mide al llegar, antes de que se calienten.</p>
${affGauge}</section>
<section aria-labelledby="s-itv"><h2 id="s-itv">El dibujo y la ITV</h2>
<p>Aquí circula mucho la cifra de 1,6 mm. En la norma española, el anexo VII del Reglamento General de Vehículos <b>no da ninguna cifra de profundidad para motos</b>: los 1,6 mm que aparecen son para otros vehículos, como los turismos. Lo que pide el Reglamento (artículo 12) es que haya dibujo en las ranuras principales.</p>
<p>Eso no quiere decir que debas apurar. Cambia el neumático antes:</p>
<ul><li><b>Si se ven los testigos de desgaste (TWI),</b> Honda pide cambiarlo de inmediato.${src('hpcx', 'PCX125, p. 98')}</li>
<li><b>Si llegas al mínimo que marca tu manual.</b> En la XMAX 250/300 es 1,6 mm en las dos ruedas; en la Forza 350, 1,5 mm delante y 2,0 mm detrás. Son límites del fabricante, no de la ley española.${src('yx300', 'XMAX 250/300, p. 8-19')}${src('hforza', 'Forza 350, p. 150')}</li></ul>
<p class="n">Más sobre la inspección en la <a href="/guias/itv-moto/">guía de la ITV de la moto</a>.</p></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Medidas de neumáticos, aceite y mantenimiento de algunos modelos muy matriculados:</p>
${list(pick(['honda-pcx125', 'honda-forza350', 'kymco-agilitys125', 'yamaha-xmax125', 'yamaha-nmax125', 'yamaha-mt07']))}
<p class="n">Ojo: la presión de la tabla es de la XMAX 250/300, no de la XMAX 125. <a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Qué presión llevan los neumáticos de una moto?', 'La que diga el manual de tu moto o su pegatina: cambia según el modelo. Por ejemplo, en frío y yendo solo, la Honda PCX125 (2024) lleva 2,00 bar delante y 2,25 bar detrás, y la Kymco Agility S 125 (2023), 1,50 y 2,00 bar.'],
      ['¿Puedo usar la presión que pone en el flanco del neumático?', 'No. Esa cifra es el máximo del neumático, no la presión de uso. Usa la del manual o la de la pegatina de la moto.'],
      ['¿Cada cuánto hay que mirar la presión de la moto?', 'Depende de a quién preguntes: Honda dice al menos una vez al mes, Michelin cada dos semanas y Yamaha, en la XMAX 250/300, antes de cada uso. Mira qué pide tu manual y revísala siempre antes de un viaje.'],
      ['¿Se mide la presión en frío o en caliente?', 'En frío. Para Michelin, eso es con la moto parada al menos 2 horas. Si la mides en caliente saldrá más alta: no quites aire para cuadrarla.'],
      ['¿Hay que subir la presión si llevo pasajero?', 'Solo si lo dice tu manual. En la Honda PCX125 la trasera pasa de 2,25 a 2,50 bar; en la Honda Forza 350 y en la Yamaha XMAX 250/300 no cambia.'],
      ['¿Cuál es la profundidad mínima del dibujo en una moto para la ITV?', 'El anexo VII del Reglamento General de Vehículos no da ninguna cifra de profundidad para motos; el artículo 12 pide que haya dibujo en las ranuras principales. No apures: cámbiala cuando se vean los testigos de desgaste o llegues al mínimo de tu manual.'],
    ],
    fuentes: ['hpcx', 'hforza', 'yx300', 'kag', 'michUK', 'michCA', 'rgv'],
    cta: cta('Lleva al día los neumáticos de tu moto en MotoAlDía — gratis, sin registro', 'Apunta tus revisiones y guarda el historial de tu moto en el móvil. También te avisa de la ITV y del seguro.'),
  });

  // ---------- Guía 5: invernaje ----------
  // Apartados de almacenamiento leídos en los manuales oficiales (15-12-2026). Páginas: numeración impresa.
  // Kymco no tiene apartado de almacenamiento: solo habla de la batería (p. 77) y del control general (p. 66).
  // Seguro: RDL 8/2004, art. 2.1 y 2.8.a (redacción de la Ley 5/2025) y página de baja temporal de la DGT.
  const chargerBtn = amzBtn('cargador mantenedor bateria moto', 'Buscar mantenedor de batería en Amazon', true, 'bateria');
  const affCharger = chargerBtn ? `<h3>Si quieres cargarla en casa</h3>
<p>Busca un cargador o mantenedor <b>para baterías de moto</b> y comprueba que sirve para el tipo de la tuya. La de la XMAX 250/300, por ejemplo, es sellada (VRLA), y Yamaha avisa de que un cargador convencional la daña.${src('yx300', 'XMAX 250/300, p. 8-28 y 9-5')}</p>
<p class="aff">${chargerBtn}</p>
<p class="n">Enlace de afiliado: si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>` : '';
  const invernaje = guia({
    slug: 'invernaje-moto', published: '2026-12-15', modified: '2026-12-15', checked: '15 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en los manuales oficiales, el BOE y la DGT el 15 de diciembre de 2026. Las páginas son las impresas en cada manual. Si el manual de tu moto dice otra cosa, manda tu manual.',
    h1: 'Cómo guardar la moto en invierno y volver a arrancarla',
    title: 'Cómo guardar la moto en invierno | MotoAlDía',
    desc: 'Guarda la moto o el scooter en invierno sin sustos: batería, gasolina, neumáticos y funda según Honda, Yamaha y Kymco, y qué mirar antes de volver a rodar.',
    intro: 'Batería, gasolina, neumáticos y funda, y qué mirar antes de volver a rodar.',
    lead: '<b>Respuesta corta:</b> guárdala <b>limpia y seca</b>, en un sitio fresco, seco y ventilado. <b>Desmonta la batería</b> y mantenla cargada, o al menos desconecta el polo negativo. Revisa la presión y, si puedes, deja las <b>ruedas sin tocar el suelo</b>. Antes de volver a rodar, haz una revisión completa. Y ojo: aunque no la muevas, <b>el seguro sigue siendo obligatorio</b>, salvo que la des de baja.',
    body: `<section aria-labelledby="s-fab"><h2 id="s-fab">Qué dice cada manual</h2>
<div class="tw"><table><thead><tr><th scope="col">Manual</th><th scope="col">Batería</th><th scope="col" style="width:42%">Gasolina y ruedas</th></tr></thead><tbody>
<tr><td>Honda PCX125 (2024)${src('hpcx', 'p. 154')}</td><td>Fuera y cargada; si se queda, sin el cable negativo</td><td><b>Gasolina:</b> no lo indica.<br><b>Ruedas:</b> las dos en el aire</td></tr>
<tr><td>Honda Forza 350 (2021)${src('hforza', 'p. 143')}</td><td>Igual que la PCX125</td><td><b>Gasolina:</b> no lo indica.<br><b>Ruedas:</b> las dos en el aire</td></tr>
<tr><td>Yamaha XMAX 400 (2018)${src('yx400', 'p. 7-30, 7-31 y 8-4')}</td><td>Fuera y cargada si para más de un mes</td><td><b>Gasolina:</b> depósito lleno y estabilizador.<br><b>Ruedas:</b> en el aire, o girarlas un poco cada mes</td></tr>
<tr><td>Yamaha XMAX 250/300 (2023)${src('yx300', 'p. 8-28, 9-4 y 9-5')}</td><td>Fuera y cargada, o con cargador de mantenimiento</td><td><b>Gasolina:</b> depósito lleno y estabilizador.<br><b>Ruedas:</b> en el aire, o girarlas un poco cada mes</td></tr>
<tr><td>Kymco Agility S 125 (2023, Kymco Italia)${src('kag', 'p. 77')}</td><td>Fuera si para más de 15 días; si se queda, sin el cable negativo</td><td>No lo indica</td></tr>
</tbody></table></div>
<p class="n">El manual de la Forza 350 es la edición europea en inglés. El de Kymco es de Kymco Italia, en italiano, y no tiene un apartado propio para guardar la moto: solo habla de la batería y de revisarla a la vuelta.</p></section>
<section aria-labelledby="s-paso"><h2 id="s-paso">Antes de guardarla, paso a paso</h2>
<ol><li><b>Arregla lo pendiente.</b> Yamaha pide hacer las reparaciones antes de guardarla, no después.${src('yx300', 'XMAX 250/300, p. 9-4')}</li>
<li><b>Lávala y sécala.</b> Agua a baja presión, sin apuntar al filtro de aire, al silenciador ni a la parte eléctrica. Honda pide además encerar la pintura (menos la mate) y poner aceite antióxido en los cromados.${src('hpcx', 'PCX125, p. 150 a 154')}</li>
<li><b>Prepara la gasolina.</b> Te lo contamos más abajo.</li>
<li><b>Revisa la presión</b> y levanta la moto, si puedes hacerlo con seguridad.</li>
<li><b>Saca la batería</b> o desconecta el negativo.</li>
<li><b>Tápala cuando esté fría.</b> Espera a que se enfríen el motor y el escape, y usa una funda que transpire.</li></ol>
<p><b>¿Dónde?</b> En un lugar fresco y seco. Yamaha avisa de que un sitio mal ventilado, o taparla mojada, trae humedad y óxido. Evita también los sótanos húmedos, los establos y los sitios con productos químicos fuertes.${src('yx400', 'XMAX 400, p. 8-4')}${src('yx300', 'XMAX 250/300, p. 9-4')}</p>
<p>Si duerme en la calle, Honda recomienda una funda que la cubra entera.${src('hpcx', 'PCX125, p. 154')}</p></section>
<section aria-labelledby="s-bat"><h2 id="s-bat">La batería: lo primero que se queja</h2>
<p>Parada, se va descargando sola. Y una batería que se queda descargada puede estropearse para siempre.${src('yx300', 'XMAX 250/300, p. 8-28')}</p>
<ul><li><b>Cuándo sacarla.</b> Aquí no coinciden: Kymco dice a partir de 15 días sin usar la moto; Yamaha, de un mes. Honda no da cifra: habla de un periodo largo.</li>
<li><b>Cómo guardarla.</b> Cargada del todo, en un lugar fresco. Honda pide que esté a la sombra y bien ventilado. Yamaha, que no baje de 0 °C ni pase de 30 °C.</li>
<li><b>Cada cuánto cargarla.</b> Una vez al mes, según Kymco y el apartado de almacenamiento de Yamaha.</li>
<li><b>Qué cable va primero.</b> Al desmontarla, el negativo. Al montarla, el positivo.${src('yx300', 'XMAX 250/300, p. 8-28')}${src('kag', 'Agility S 125, p. 75 y 76')}</li></ul>
<p><b>No uses un cargador de coche.</b> Honda avisa de que puede sobrecalentar la batería y dañarla, y pide sacarla de la moto antes de cargarla.${src('hpcx', 'PCX125, p. 141')}</p>
${affCharger}</section>
<section aria-labelledby="s-gas"><h2 id="s-gas">La gasolina: ¿depósito lleno o vacío?</h2>
<p><b>Lleno, según Yamaha,</b> y con estabilizador de gasolina. Así se evita que el depósito se oxide y que la gasolina se estropee.${src('yx400', 'XMAX 400, p. 8-4')}</p>
<p>En la XMAX 250/300, después de echar el estabilizador hay que dejar el motor en marcha 5 minutos. Hazlo al aire libre.${src('yx300', 'p. 9-4')}</p>
<p>En los manuales de Honda y Kymco de la tabla no hemos encontrado qué hacer con el depósito al guardarla. Honda sí avisa de no usar gasolina pasada o sucia.${src('hpcx', 'PCX125, p. 15')}</p></section>
<section aria-labelledby="s-rue"><h2 id="s-rue">Los neumáticos</h2>
<p>Con la moto quieta durante meses, el peso cae siempre en el mismo punto de la goma. Por eso conviene dejar las dos ruedas en el aire, como piden Honda y Yamaha. En la PCX125 se hace con el caballete central y un taco.${src('hpcx', 'PCX125, p. 154')}</p>
<p><b>¿No puedes levantarla?</b> Yamaha da una alternativa fácil: gira un poco las ruedas una vez al mes.${src('yx400', 'XMAX 400, p. 8-4')}${src('yx300', 'XMAX 250/300, p. 9-4')}</p>
<p>Deja la presión en la cifra de tu manual. Si dudas, mira la <a href="/guias/presion-neumaticos-moto/">guía de la presión de los neumáticos</a>.</p></section>
<section aria-labelledby="s-cad"><h2 id="s-cad">Si tu moto lleva cadena</h2>
<p>Los scooters de la tabla no llevan cadena, pero muchas motos con marchas sí. En la CB125R, Honda pide <b>lubricar la cadena</b> antes de guardarla, después de lavar la moto.${src('hcb125', 'CB125R, p. 124')}</p>
<p>Límpiala con un producto para cadenas con juntas tóricas y engrásala con un lubricante específico. Nada de agua a presión, cepillos de alambre ni disolventes. Y que no caiga grasa en los frenos ni en los neumáticos.${src('hcb125', 'CB125R, p. 62')}</p></section>
<section aria-labelledby="s-tal"><h2 id="s-tal">Dos pasos extra de Yamaha</h2>
<ul><li><b>Tapar el escape</b> con una bolsa de plástico, para que no entre humedad. Hazlo en frío y déjate una nota a la vista para quitarla antes de arrancar.${src('yx400', 'XMAX 400, p. 8-4')}${src('yx300', 'XMAX 250/300, p. 9-5')}</li>
<li><b>Proteger el motor por dentro</b> con un poco de aceite por el hueco de la bujía. Si no lo has hecho nunca, déjaselo al taller: el manual avisa del riesgo de chispas y lesiones si no se hace bien.${src('yx400', 'XMAX 400, p. 8-4')}${src('yx300', 'XMAX 250/300, p. 9-4')}</li></ul></section>
<section aria-labelledby="s-seg"><h2 id="s-seg">Por tu seguridad</h2>
<ul><li><b>No arranques la moto en un garaje cerrado.</b> El escape suelta monóxido de carbono: no se ve, no huele y puede matar. Yamaha avisa de que abrir puertas o ventanas no basta.${src('hpcx', 'PCX125, p. 4 y 5')}${src('yx300', 'XMAX 250/300, p. 1-2 y 1-3')}</li>
<li><b>La gasolina arde y explota con facilidad.</b> Manéjala al aire libre, con el motor parado y lejos de chispas, llamas y calor. Limpia enseguida lo que se derrame.${src('hpcx', 'PCX125, p. 15 y 78')}</li>
<li><b>La batería suelta hidrógeno, que es explosivo, y lleva ácido.</b> Cárgala en un sitio ventilado, sin chispas ni cigarrillos cerca, y lejos de los niños.${src('yx400', 'XMAX 400, p. 7-30 y 7-31')}</li></ul></section>
<section aria-labelledby="s-des"><h2 id="s-des">Despierta tu moto: antes de volver a rodar</h2>
<p>Honda pide revisar todo lo que marca el programa de mantenimiento, y Kymco, un control general. Esta lista te sirve de guía:${src('hpcx', 'PCX125, p. 90 y 154')}${src('kag', 'Agility S 125, p. 66')}</p>
<ol><li><b>Quita lo que pusiste:</b> la funda, los tacos y la bolsa del escape.</li>
<li><b>Monta la batería</b> bien cargada. Primero el positivo y después el negativo.</li>
<li><b>Neumáticos:</b> mira su estado y ajusta la presión en frío.</li>
<li><b>Frenos:</b> prueba que funcionan. Mira también el nivel del líquido y el desgaste de las pastillas.</li>
<li><b>Aceite y refrigerante:</b> comprueba el nivel y busca fugas, también en el suelo.</li>
<li><b>Gasolina:</b> que haya suficiente y no esté pasada.</li>
<li><b>Acelerador:</b> abre suave y se cierra del todo, con el manillar en cualquier posición.</li>
<li><b>Luces, intermitentes y bocina:</b> que funcione todo.</li>
<li><b>Caballete lateral:</b> comprueba que corta el encendido, si tu moto lo lleva.</li>
<li><b>Papeles:</b> seguro en vigor e <a href="/guias/itv-moto/">ITV al día</a>.</li></ol>
<p><b>¿No arranca a la primera?</b> Tranquilo: Kymco avisa de que puede pasar tras unos días parada. Pide girar un poco el acelerador y repetir el arranque varias veces.${src('kag', 'Agility S 125, p. 42')}</p>
<p><b>Si la batería está muerta, cárgala.</b> Honda no recomienda arrancar con pinzas desde la batería de un coche: puede dañar el sistema eléctrico.${src('hpcx', 'PCX125, p. 141')}</p>
<p>Si algo no te cuadra, llévala al taller antes de rodar.</p></section>
<section aria-labelledby="s-sgo"><h2 id="s-sgo">¿Y el seguro, si no la muevo?</h2>
<p><b>Sigue siendo obligatorio.</b> La ley pide a todo propietario de un vehículo a motor con estacionamiento habitual en España que tenga un seguro y lo mantenga en vigor. Que esté parada en el garaje no es, por sí solo, una excepción.</p>
<p>La excepción es darla de <b>baja temporal</b> (o definitiva) en la DGT y no usarla. Según la DGT:</p>
<ul><li>No puedes circular mientras esté de baja.</li>
<li>Tiene que estar en una propiedad privada. Si se queda en la vía pública, necesita seguro e ITV en vigor.</li>
<li>Dura un año como máximo y se puede prorrogar. Si no la prorrogas, la moto vuelve sola a estar de alta.</li>
<li>Guarda el justificante y llévalo a tu aseguradora para que paralice la póliza.</li>
<li>Pide el alta antes de volver a circular.</li></ul>
<p class="n">Fuentes: ${ext('lrc')} (apartados 1 y 8) y ${ext('baja')}.</p></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Aceite, neumáticos y mantenimiento de algunos scooters muy matriculados:</p>
${list(pick(['honda-pcx125', 'honda-forza350', 'kymco-agilitys125', 'yamaha-xmax125', 'yamaha-nmax125', 'honda-forza125']))}
<p class="n">Ojo: la tabla de arriba usa los manuales de la XMAX 400 y la XMAX 250/300, no el de la XMAX 125. <a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Hay que quitar la batería si no uso la moto en invierno?', 'Es lo que piden los manuales que hemos leído. Kymco (Agility S 125) lo dice a partir de 15 días parada y Yamaha (XMAX), a partir de un mes. Si la dejas puesta, Honda y Kymco piden desconectar el polo negativo.'],
      ['¿Guardo la moto con el depósito lleno o vacío?', 'Yamaha pide guardarla con el depósito lleno y estabilizador de gasolina, para que el depósito no se oxide y la gasolina no se estropee. En los manuales de Honda y Kymco que hemos revisado no hemos encontrado indicaciones sobre esto.'],
      ['¿Es buena idea arrancarla de vez en cuando en el garaje?', 'Nunca en un garaje cerrado: el monóxido de carbono del escape puede matar, y Yamaha avisa de que abrir puertas o ventanas no basta. Lo que piden los manuales para que la batería aguante es desmontarla y mantenerla cargada.'],
      ['¿Qué hago si no puedo levantar la moto del suelo?', 'Gira un poco las ruedas una vez al mes. Es la alternativa que da Yamaha para que los neumáticos no se estropeen siempre en el mismo punto.'],
      ['¿Necesito seguro si la moto está parada en el garaje?', 'Sí. El seguro es obligatorio aunque no la uses. La excepción es darla de baja temporal o definitiva en la DGT y no usarla; además, la DGT indica que debe estar en una propiedad privada, fuera de la vía pública.'],
      ['¿Qué reviso antes de volver a usarla?', 'Batería, presión y estado de los neumáticos, frenos, niveles de aceite y refrigerante, fugas, gasolina, acelerador, luces y bocina. Honda pide, además, revisar todo lo que marca el programa de mantenimiento.'],
    ],
    fuentes: ['hpcx', 'hforza', 'yx400', 'yx300', 'kag', 'hcb125', 'lrc', 'baja'],
    cta: cta('Tu moto descansa, sus fechas no: MotoAlDía te avisa — gratis, sin registro', 'Apunta la ITV, el seguro y la próxima revisión antes de guardarla: verás el aviso al abrir la app y puedes llevar las fechas al calendario de tu móvil.'),
  });

  // ---------- Guía 6: aceite ----------
  // Datos leídos en los manuales oficiales (15-12-2026). Páginas: numeración impresa.
  // SIN cifra a propósito: cambio periódico de la CB125R y de la MT-07 (no se pudo leer bien la tabla de su manual).
  const oilBtn = amzBtn('aceite moto 4 tiempos', 'Buscar aceite de moto 4 tiempos en Amazon', true, 'aceite');
  const affAceite = oilBtn ? `<h3>Si tienes que comprar aceite</h3>
<p>Abre antes el manual y apunta tres cosas: viscosidad (por ejemplo, 10W-40), norma JASO (MA, MA2 o MB) y API mínima. Las tres tienen que cuadrar con lo que pone en el envase.</p>
<p class="aff">${oilBtn}</p>
<p class="n">Enlace de afiliado: si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>` : '';
  const aceite = guia({
    slug: 'aceite-moto', published: '2026-12-15', modified: '2026-12-15', checked: '15 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en los manuales oficiales y en las demás fuentes el 15 de diciembre de 2026. Las páginas son las impresas en cada manual. Si el manual de tu moto dice otra cosa, manda tu manual.',
    h1: 'Qué aceite lleva mi moto y cada cuánto se cambia',
    title: 'Qué aceite lleva mi moto y cada cuánto se cambia',
    desc: 'Qué aceite lleva tu moto o scooter y cada cuánto se cambia según Honda, Yamaha y Kymco. Qué significan 10W-40, API y JASO MA, MA2 y MB, sin agobios.',
    intro: 'Qué significan 10W-40 y JASO MA o MB, cada cuánto se cambia y cómo mirar el nivel.',
    lead: '<b>Respuesta corta:</b> tu moto lleva el aceite que dice <b>su manual</b>: una viscosidad (como 10W-30 o 10W-40) y una norma <b>JASO</b> (MA, MA2 o MB). El primer cambio llega muy pronto, entre los <b>300 y los 1.000 km</b>. Después, en los cuatro manuales donde hemos podido leer el intervalo, toca <b>cada 3.000 a 6.000 km</b>, según el modelo.',
    body: `<section aria-labelledby="s-donde"><h2 id="s-donde">Dónde lo pone en tu manual</h2>
<ul><li><b>Qué aceite y cuánto:</b> busca «Especificaciones», casi al final. Ahí están la viscosidad, la norma y los litros.</li>
<li><b>Cada cuánto:</b> busca la tabla de mantenimiento periódico.</li>
<li><b>Cómo mirar el nivel:</b> busca «aceite de motor» en el índice.</li></ul>
<p>¿No tienes el manual? Algunas marcas lo publican en su web. Si no lo encuentras, pregunta en un concesionario con el modelo y el año exactos.</p></section>
<section aria-labelledby="s-ej"><h2 id="s-ej">Qué aceite piden seis manuales oficiales</h2>
<div class="tw"><table><thead><tr><th scope="col">Moto</th><th scope="col">Aceite</th><th scope="col">Cantidad</th></tr></thead><tbody>
<tr><td>Honda PCX125 (2024)${src('hpcx', 'p. 94 y 161')}</td><td>10W-30, JASO&nbsp;MB, API SJ o superior</td><td>0,8 L; 0,85 L si se limpia el filtro tamiz</td></tr>
<tr><td>Kymco Agility S 125 (2023, Kymco Italia)${src('kag', 'p. 57 y 67')}</td><td>10W-40, JASO&nbsp;MA2, API SL/SM</td><td>0,8 L</td></tr>
<tr><td>Yamaha XMAX 250/300 Tech Max (2023)${src('yx300', 'p. 8-11 y 10-1')}</td><td>10W-40 o 0W-30, JASO&nbsp;MA o MB, API SG o superior</td><td>1,5 L; 1,6 L con filtro</td></tr>
<tr><td>Yamaha YZF-R125 (2021)${src('yr125', 'p. 6-14 y 8-1')}</td><td>10W-40, JASO&nbsp;MA, API SG o superior</td><td>0,85 L; 0,95 L con filtro</td></tr>
<tr><td>Honda CB125R (2018)${src('hcb125', 'p. 131')}</td><td>10W-30, JASO&nbsp;MA, API SG o superior</td><td>1,0 L</td></tr>
<tr><td>Yamaha MT-07 (2014)${src('ymt07', 'p. 8-1')}</td><td>Varias, de 10W-30 a 20W-50; JASO&nbsp;MA, API SG o superior</td><td>2,3 L; 2,6 L con filtro</td></tr>
</tbody></table></div>
<p class="n">Son ejemplos de esos modelos y años: no los uses para otra moto, aunque se parezca. El manual de Kymco es de Kymco Italia, en italiano, y el de la MT-07 es la edición europea en inglés.</p></section>
<section aria-labelledby="s-cada"><h2 id="s-cada">Cada cuánto se cambia</h2>
<div class="tw"><table><thead><tr><th scope="col">Moto</th><th scope="col">Primer cambio</th><th scope="col">Después</th></tr></thead><tbody>
<tr><td>Yamaha YZF-R125 (2021)${src('yr125', 'p. 5-1 y 6-7')}</td><td>1.000 km</td><td>Cada 3.000 km</td></tr>
<tr><td>Kymco Agility S 125 (2023)${src('kag', 'p. 81')}</td><td>300 km</td><td>Cada 4.000 km</td></tr>
<tr><td>Yamaha XMAX 250/300 (2023)${src('yx300', 'p. 5-4')}</td><td>1.000 km</td><td>El aviso del cuadro sale luego a los 4.000 km y, después, cada 5.000 km</td></tr>
<tr><td>Honda PCX125 (2024)${src('hpcx', 'p. 27')}</td><td>1.000 km</td><td>A los 6.000 km de poner el aviso a cero</td></tr>
</tbody></table></div>
<p>Fíjate: dos 125 pueden ir una cada 3.000 km y otra cada 6.000. Por eso no vale lo que haga tu colega con la suya.</p>
<p><b>¿Haces pocos kilómetros?</b> El aceite también envejece con el tiempo, según Honda. Mira si tu manual marca además un plazo en meses o una revisión anual.${src('hcb125', 'CB125R, p. 61')}</p>
<p class="n">De la CB125R y la MT-07 no damos intervalo: no hemos podido leer con seguridad la tabla de su manual. ¿Moto nueva? Mira la <a href="/guias/rodaje-moto-nueva/">guía del rodaje</a>.</p></section>
<section aria-labelledby="s-sig"><h2 id="s-sig">Qué significan las letras del bote</h2>
<h3>SAE: 10W-40, 10W-30…</h3>
<p>Es la <b>viscosidad</b>, lo espeso que es el aceite. El número con la W (de <i>winter</i>, invierno) habla del comportamiento en frío: cuanto más bajo, mejor fluye al arrancar. El segundo habla del aceite en caliente: cuanto más alto, más espeso se mantiene.</p>
<h3>API: SG, SJ, SL…</h3>
<p>Es el <b>nivel de calidad</b> para motores de gasolina. La segunda letra avanza con las normas más nuevas: SJ es posterior a SG. Si tu manual dice «SG o superior», un SJ o un SL cumplen esa parte.</p>
<h3>JASO: MA, MA2 o MB</h3>
<p>Es la norma <b>pensada para motos de 4 tiempos</b>, y la que más se pasa por alto. Dice cuánto resbala el aceite:</p>
<ul><li><b>MA y MA2:</b> alta fricción. No hacen patinar el embrague.</li>
<li><b>MB:</b> baja fricción. Resbala más.</li></ul>
<p class="n">Fuente: ${ext('fuchs')}.</p></section>
<section aria-labelledby="s-emb"><h2 id="s-emb">¿Marchas o scooter? Por qué importa</h2>
<p><b>En muchas motos con marchas,</b> el embrague va bañado en el mismo aceite que el motor: es el «embrague húmedo». Si el aceite resbala demasiado, el embrague puede patinar. Por eso la YZF-R125, la CB125R y la MT-07 piden JASO&nbsp;MA. Yamaha avisa, además, de que no le eches aditivos.${src('yr125', 'YZF-R125, p. 6-14')}</p>
<p><b>En un scooter de variador,</b> el embrague suele ir en seco, aparte del aceite del motor. Por eso algunos usan MB, como la PCX125.</p>
<p><b>Pero «scooter» no siempre es «MB».</b> La Kymco Agility S 125 pide MA2 y la XMAX 250/300 admite MA o MB. Manda tu manual, no el tipo de moto.</p>
<p><b>Ojo con el aceite de coche.</b> Honda pide evitar los que llevan la etiqueta «Energy Conserving» o «Resource Conserving». Yamaha, en la YZF-R125, descarta los «Energy Conserving II» o superiores.${src('hpcx', 'PCX125, p. 94')}${src('yr125', 'YZF-R125, p. 6-14')}</p>
${affAceite}</section>
<section aria-labelledby="s-niv"><h2 id="s-niv">Cómo mirar el nivel, paso a paso</h2>
<ol><li>Pon la moto en un <b>suelo llano y bien recta</b>. Si tiene caballete central, úsalo. Inclinada, la medida engaña.</li>
<li><b>Sigue el calentamiento de tu manual,</b> porque cambia. Honda: en frío, 3 a 5 minutos al ralentí, apagar y esperar 2 o 3 minutos. Yamaha: calentar, apagar y esperar unos minutos. Kymco: con el motor frío.</li>
<li><b>Si lleva varilla:</b> sácala, límpiala y métela hasta que asiente, <b>sin enroscarla</b>. Vuelve a sacarla y mira la marca. Así es en la PCX125, la CB125R, la YZF-R125 y la Agility S 125.</li>
<li><b>Si lleva mirilla</b> (una ventanita en el motor), mira el aceite a través de ella. Es el caso de la XMAX 250/300 y la MT-07.</li>
<li>Tiene que quedar <b>entre el mínimo y el máximo</b>. Si falta, añade poco a poco del mismo aceite y no pases del máximo.</li></ol>
<p class="n">Manuales:${src('hpcx', 'PCX125, p. 103 y 104')}${src('yx300', 'XMAX 250/300, p. 8-11')}${src('yr125', 'YZF-R125, p. 6-12')}${src('kag', 'Agility S 125, p. 56 y 57')}</p>
<p><b>Por seguridad:</b> no arranques la moto en un garaje cerrado, porque el humo del escape puede matar. Y cuidado con el motor, el escape y el aceite calientes: queman.${src('hpcx', 'PCX125, p. 4 y 5')}</p>
<p>¿Baja mucho de una semana a otra o ves manchas en el suelo? Llévala al taller.</p></section>
<section aria-labelledby="s-tra"><h2 id="s-tra">Los scooters llevan un segundo aceite</h2>
<p>Es el de la <b>transmisión final</b>, junto a la rueda trasera. Va aparte del aceite del motor y tiene su propio calendario:</p>
<ul><li><b>Honda PCX125:</b> cada 2 años.${src('hpcx', 'p. 88')}</li>
<li><b>Kymco Agility S 125:</b> a los 300 km y, después, cada 8.000 km. Usa 80W-90, distinto del aceite del motor.${src('kag', 'p. 71 y 81')}</li></ul>
<p>Cuando lleves el scooter al taller, pregunta si toca también este.</p></section>
<section aria-labelledby="s-usa"><h2 id="s-usa">Qué hacer con el aceite usado</h2>
<p><b>Nunca al desagüe, al suelo ni a la basura.</b> El Real Decreto 679/2006 prohíbe verter aceite usado al alcantarillado, a las aguas y al suelo (artículo 5), y pide entregarlo a un gestor autorizado (artículo 6).</p>
<ul><li><b>Si lo cambia el taller,</b> no tienes que llevarte nada.</li>
<li><b>Si lo cambias tú,</b> guárdalo en un envase que cierre bien, sin mezclarlo con agua ni con otros líquidos. Llévalo a un <b>punto limpio</b>. Llama antes: lo que admite cada uno depende de tu ayuntamiento.</li></ul>
<p>Honda lo explica igual en su manual: recipiente homologado y centro de reciclaje.${src('hpcx', 'PCX125, p. 156')}</p>
<p class="n">Fuentes: ${ext('rd679')} y ${ext('plimpio')}.</p></section>
<section aria-labelledby="s-err"><h2 id="s-err">Errores típicos de novato</h2>
<ul><li><b>Mirar solo el 10W-40.</b> Dos botes con la misma viscosidad pueden llevar distinta norma JASO.</li>
<li><b>Enroscar la varilla para medir.</b> En los manuales de arriba se mide sin enroscar.</li>
<li><b>Medir con la moto en la pata de cabra.</b> Inclinada, el nivel engaña.</li>
<li><b>Llenar por encima del máximo.</b> Más aceite no es mejor.</li>
<li><b>Mezclar.</b> Honda pide no mezclar marcas ni grados.${src('hpcx', 'PCX125, p. 103 y 104')}</li>
<li><b>Saltarse el primer cambio.</b> Es el que antes llega: en la Agility S 125, a los 300 km.</li>
<li><b>Cambiarlo sin saber.</b> Yamaha, en la XMAX 250/300, pide que el cambio lo haga un concesionario. Si no lo has hecho nunca, deja que te enseñe alguien con experiencia.${src('yx300', 'p. 8-11 y 8-12')}</li></ul></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Aceite, neumáticos y mantenimiento de algunos modelos muy matriculados:</p>
${list(pick(['honda-pcx125', 'kymco-agilitys125', 'yamaha-mt07', 'yamaha-nmax125', 'yamaha-xmax125', 'honda-forza125']))}
<p class="n">Ojo: las tablas de arriba usan el manual de la XMAX 250/300, no el de la XMAX 125, y el de la MT-07 de 2014. <a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Qué aceite lleva mi moto?', 'El que pone en las especificaciones de su manual: viscosidad (por ejemplo, 10W-40), norma JASO (MA, MA2 o MB) y API mínima. Por ejemplo, la Honda PCX125 (2024) pide 10W-30 JASO MB y la Yamaha YZF-R125 (2021), 10W-40 JASO MA.'],
      ['¿Cada cuántos kilómetros se cambia el aceite de la moto?', 'Depende del modelo. Tras el primer cambio, la Yamaha YZF-R125 (2021) lo pide cada 3.000 km, la Kymco Agility S 125 (2023), cada 4.000 km, y la Honda PCX125 (2024), a los 6.000 km de poner el aviso a cero.'],
      ['¿Puedo echar aceite de coche a la moto?', 'No, salvo que cumpla todo lo que pide tu manual, incluida la norma JASO. En una moto con embrague húmedo, un aceite que resbala demasiado puede hacer que el embrague patine.'],
      ['¿Qué diferencia hay entre JASO MA, MA2 y MB?', 'MA y MA2 son aceites de alta fricción, que no hacen patinar el embrague. MB es de baja fricción y lo usan algunos scooters de variador. No los cambies por tu cuenta: usa la que pida tu manual.'],
      ['¿Todos los scooters llevan aceite JASO MB?', 'No. La Honda PCX125 (2024) pide MB, pero la Kymco Agility S 125 (2023) pide MA2 y la Yamaha XMAX 250/300 (2023) admite MA o MB.'],
      ['¿Dónde tiro el aceite usado de la moto?', 'En un punto limpio, dentro de un envase bien cerrado; llama antes para confirmar que lo admiten. Está prohibido verterlo al alcantarillado, a las aguas o al suelo. Si lo cambia el taller, se encarga el taller.'],
    ],
    fuentes: ['hpcx', 'hcb125', 'yx300', 'yr125', 'ymt07', 'kag', 'fuchs', 'rd679', 'plimpio'],
    cta: cta('Lleva el historial de aceite de tu moto en MotoAlDía — gratis, sin registro', 'Apunta cada cambio y los kilómetros, y tendrás el historial en el móvil. Para saber cuándo toca, usa el intervalo de tu manual.'),
  });

  const guias = [itv, a2, rodaje, presion, invernaje, aceite];

  // ---------- Índice ----------
  const t = 'Guías para moteros: ITV, carnés y más | MotoAlDía';
  const d = 'Guías claras para el motero novato: la ITV, qué moto llevar con el A2, el A1 o el B, el rodaje, el aceite, los neumáticos y cómo guardarla en invierno.';
  const canon = SITE + '/guias/';
  const body = `<h1>Guías para moteros</h1>
<p>Lo que necesitas saber, explicado sin agobios y con la fuente oficial al lado.</p>
<section aria-labelledby="s-l"><h2 id="s-l">Guías</h2><ul class="ls">${guias.map(x => `<li><a href="${x.url.replace(SITE, '')}">${esc(x.h1)}<span>${esc(x.intro)}</span></a></li>`).join('')}</ul></section>
<section aria-labelledby="s-m"><h2 id="s-m">Fichas de motos</h2><p>Aceite, neumáticos y mantenimiento de las motos más matriculadas en España: <a href="/motos/">ver todas las fichas</a>.</p></section>
${cta('Lleva el mantenimiento de tu moto en MotoAlDía — gratis, sin registro', 'Avisos de ITV, seguro y revisiones, y el historial de tu moto en el móvil.')}`;
  const index = { rel: 'guias/index.html', url: canon, lastmod: guias.map(x => x.lastmod).reduce((a, b) => (b > a ? b : a), LASTMOD), title: t, desc: d,
    html: page({ title: t, desc: d, canon, crumbs: [['Inicio', SITE + '/'], ['Guías', canon]], body }) };

  return [index, ...guias];
}
