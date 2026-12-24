// Guías de MotoAlDía (SEO). Lo usa tools/gen-motos.mjs: no se ejecuta solo.
// Datos: solo los verificados en fuente oficial (ITV y carnés: 13-12-2026; rodaje: 14-12-2026; presión, invernaje y aceite: 15-12-2026; segunda mano y arranque en frío: 16-12-2026; ITV desfavorable: 20-12-2026; regalos y cadena: 21-12-2026; frío y hielo, transferencia, cargador, candado y guantes de invierno: 22-12-2026; equipación obligatoria: 24-12-2026).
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
  // Segunda mano
  dgtinf: ['DGT (sede electrónica): informe de un vehículo', 'https://sede.dgt.gob.es/es/vehiculos/informacion-de-vehiculos/informe-de-un-vehiculo/'],
  dgttra: ['DGT (sede electrónica): transferencia o cambio de titularidad de un vehículo', 'https://sede.dgt.gob.es/es/vehiculos/transferencias-de-vehiculos/index.html'],
  dgtnot: ['DGT (sede electrónica): notificación de venta', 'https://sede.dgt.gob.es/es/vehiculos/notificacion-de-venta/'],
  rgv32: ['Real Decreto 2822/1998, Reglamento General de Vehículos (texto consolidado, BOE): artículos 32 y 33', 'https://boe.es/buscar/pdf/1999/BOE-A-1999-1826-consolidado.pdf'],
  compv: ['Compraventa de vehículos: transferencia, administracion.gob.es', 'https://administracion.gob.es/pag_Home/Tu-espacio-europeo/derechos-obligaciones/ciudadanos/vehiculos/compraventa/matriculacion.html'],
  larioja: ['Gobierno de La Rioja, Tributos: compraventa de vehículos usados', 'https://www.larioja.org/tributos/es/portada/asistencia-tributaria-contribuyente/guias-breves/compraventa-vehiculos-usados'],
  trlcu: ['Real Decreto Legislativo 1/2007, Ley de Consumidores (texto consolidado, BOE): artículos 120 y 121', 'https://boe.es/buscar/epub/2007/BOE-A-2007-20555-consolidado.epub'],
  garant: ['Garantías en la compra de bienes, administracion.gob.es', 'https://administracion.gob.es/tu-espacio-europeo/derechos-obligaciones/ciudadanos/consumidores/compraventa/garantias'],
  cmad: ['Comunidad de Madrid, Consumo: garantía en compras a un particular (Código Civil, artículos 1461 y 1484)', 'https://www.comunidad.madrid/faq/garantia-compras-particular'],
  cresp: ['Junta de Andalucía, Consumo Responde: la compra de vehículos usados', 'https://www.consumoresponde.es/art%C3%ADculos/la_compra_de_vehiculos_usados_o_de_segunda_mano'],
  yuasa: ['Yuasa (fabricante de baterías, EE. UU.): cuándo cambiar la batería de la moto (en inglés)', 'https://www.yuasabatteries.com/resources/guides/when-to-replace-your-motorcycle-battery/'],
  // Arranque en frío
  hcb650: ['Honda España: manual del propietario CB650R y CBR650R, en español', 'https://motos.honda.es/wp-content/uploads/manuales/CB650RAC_CBR650RAC_OM_35MKY7001_spa_WEB.pdf'],
  yuasag: ['Yuasa (EE. UU.): mantenimiento y almacenamiento de la batería (en inglés)', 'https://www.yuasabatteries.com/resources/battery-maintenance-storage/'],
  yuasaw: ['Yuasa (EE. UU.): la batería en invierno (en inglés)', 'https://www.yuasabatteries.com/winter-battery-storage/'],
  exide: ['Exide (fabricante de baterías): consejos de invierno para la batería del coche (en inglés)', 'https://www.exidegroup.com/uk/en/winter-tips-for-long-battery-life'],
  // Cadena
  kz900: ['Kawasaki: manual del propietario Z900, en español, publicado por Auteco (distribuidor en Colombia)', 'https://blog.auteco.com.co/wp-content/uploads/2020/06/Manual-de-propietario_z900.pdf'],
  didf: ['D.I.D (fabricante de cadenas): preguntas frecuentes (en inglés)', 'https://didchain.com/pages/faq-frequently-asked-questions'],
  // Regalos y equipación
  rd518: ['Real Decreto 518/2026, que modifica el Reglamento General de Circulación (BOE): artículo 118 y disposiciones transitorias', 'https://www.boe.es/boe/dias/2026/06/26/pdfs/BOE-A-2026-13889.pdf'],
  dgtvul: ['DGT: nota de prensa sobre los cambios del Reglamento General de Circulación (23 de junio de 2026)', 'https://www.dgt.es/comunicacion/notas-de-prensa/20260623-RD-usuarios-vulnerables/'],
  dgtmoto: ['DGT: viaja seguro en moto', 'https://www.dgt.es/muevete-con-seguridad/viaja-seguro/en-moto/'],
  dgtair: ['DGT: guía y catálogo de airbags para motoristas de ANESDOR (19 de diciembre de 2025)', 'https://www.dgt.es/comunicacion/notas-de-prensa/20251219-impulso-airbag-para-motoristas/index.html'],
  ocug: ['OCU: cómo elegir guantes de moto', 'https://www.ocu.org/coches/coches/consejos/guantes-moto-como-elegir'],
  eurof: ['Eurofins (laboratorio de ensayos): normas europeas de la ropa de moto (en inglés)', 'https://www.eurofins.com/textile-leather/articles/safeguarding-bikers-navigating-eu-regulations-for-motorcyclist-protective-garments/'],
  // Frío y hielo
  dgtadv: ['DGT: guía de conducción en condiciones meteorológicas adversas (NIPO 128-26-101-9)', 'https://www.dgt.es/.galleries/enlaces/estaticos/Manual-conduccion-condiciones-meteorologicas-adversas.html'],
  dgtnav: ['DGT: Operación Navidad 2023-2024, consejos y normas de seguridad vial (apartado 4.7, hielo y nieve)', 'https://www.dgt.es/export/sites/web-DGT/.galleries/downloads/conoce-el-estado-del-trafico/operaciones-especiales/4_Operacion-de-Trafico-Navidad-2023-2024_Consejos-y-normas-de-Seguridad-Vial_V-I.pdf'],
  dgt268: ['Revista Tráfico y Seguridad Vial (DGT), n.º 268: suplemento de invierno, nieve y hielo (2024)', 'https://revista.dgt.es/Galerias/hemeroteca/revista/N268-SUP-INVIERNO.pdf'],
  tasas: ['Ministerio del Interior: tasas de Tráfico (grupo 1, permisos de circulación: códigos 1.2 y 1.5)', 'https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/tramites-y-gestiones/tasas/trafico/'],
  devol: ['Compraventa de productos: devoluciones, administracion.gob.es', 'https://administracion.gob.es/tu-espacio-europeo/derechos-obligaciones/ciudadanos/consumidores/compraventa/devolucion'],
  // Cargador de batería (22-12-2026)
  yuasafaq: ['Yuasa (EE. UU.): preguntas frecuentes sobre baterías (en inglés)', 'https://www.yuasabatteries.com/faqs.php'],
  yuasa1a: ['Yuasa (EE. UU.): manual del cargador y mantenedor automático de 1 A para baterías de plomo (en inglés)', 'https://www.yuasabatteries.com/wp-content/uploads/2022/07/YUA1AMPCH-MANUAL-English.x57757.pdf'],
  yuasauk: ['Yuasa (Reino Unido): cuidado y mantenimiento de la batería de la moto (en inglés)', 'https://www.yuasa.com/uk/info-hub/motorcycle-battery-care-and-maintenance'],
  kawbat: ['Kawasaki Motors Corp., U.S.A.: Service Policy MC 23-03, requisitos para activar y cargar baterías (14 de febrero de 2023, publicado por la NHTSA, en inglés)', 'https://static.nhtsa.gov/odi/tsbs/2023/MC-10232195-0001.pdf'],
  // Candado (22-12-2026)
  ssmoto: ['Sold Secure (laboratorio británico que prueba candados): grados para motos y bicis eléctricas, Powered Cycle Gold y Diamond (en inglés)', 'https://soldsecure.com/ratings/powered-cycle'],
  // Ropa de lluvia (22-12-2026)
  racell: ['RACE: consejos para conducir una moto con lluvia, nieve, hielo o viento', 'https://www.race.es/conducir-motos-lluvia-nieve-hielo-viento'],
  fris343: ['Fristads (fabricante de ropa de trabajo): la norma EN 343 / EN ISO 24232 de ropa contra la lluvia (en inglés)', 'https://www.fristads.com/en/product-info/product-facts/standard-facts/en-343'],
  krydisc: ['Kryptonite (fabricante de candados): instrucciones de su candado de disco para moto (en inglés)', 'https://support.kryptonitelock.com/hc/en-us/article_attachments/360018419633'],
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
${g.aff ? g.aff + '\n' : ''}${g.body}
${faqHTML(g.faq)}
${fuentes(g.fuentes, g.fuentesNota || `Datos comprobados en la fuente oficial el ${g.checked}. Si la norma cambia, manda la fuente oficial.`)}
${g.cta}
<p class="n"><a href="/guias/">Ver todas las guías</a> · <a href="/motos/">Fichas de motos</a></p>`;
    // Cada clic de afiliado dice de qué guía viene (orden del Encargado 2, 22/12).
    const bodyO = body.replace(/data-umami-event="afiliado-clic"(?![^>]*data-umami-event-origen)/g, `data-umami-event="afiliado-clic" data-umami-event-origen="${g.slug}"`);
    return { rel: `guias/${g.slug}/index.html`, url: canon, lastmod: g.modified || LASTMOD, title: g.title, desc: g.desc, h1: g.h1, intro: g.intro,
      html: page({ title: g.title, desc: g.desc, canon, crumbs: [['Inicio', SITE + '/'], ['Guías', SITE + '/guias/'], [g.h1, canon]], body: bodyO, extraLd, ogImage: g.ogImage, css: g.css }) };
  }

  // ---------- Guía 1: ITV ----------
  const itv = guia({
    slug: 'itv-moto', published: '2026-12-13', modified: '2026-12-20', checked: '13 de diciembre de 2026',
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
<p>Lo más fácil es no llegar ahí: apunta la fecha en MotoAlDía y te avisa a tiempo.</p>
<p>¿Te ha salido desfavorable? Mira <a href="/guias/itv-desfavorable-moto/">qué hacer si la ITV de la moto sale desfavorable</a>.</p></section>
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
    slug: 'carne-a2-que-moto', published: '2026-12-13', modified: '2026-12-24', checked: '13 de diciembre de 2026',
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
<section aria-labelledby="s-eq"><h2 id="s-eq">Tu primera equipación</h2>
<p>Con el carné recién sacado, lo primero es el <b>casco</b>. La DGT aconseja probártelo antes de comprarlo, quedarte con la talla más ajustada si dudas entre dos y no comprarlo nunca de segunda mano.</p>
<p>Después, sin gastar de más, empieza por lo que vas a usar a diario:</p>
<ul><li><a href="/guias/equipacion-obligatoria-moto/">Equipación obligatoria para ir en moto</a>: casco, guantes y calzado, lo que pide la ley desde octubre de 2026.</li>
<li><a href="/guias/guantes-moto-invierno/">Guantes de moto de invierno</a>: qué mirar en la etiqueta para que protejan de verdad.</li>
<li><a href="/guias/ropa-lluvia-moto/">Ropa de lluvia para moto</a>: para no llegar calado al trabajo ni a clase.</li>
<li><a href="/guias/candado-moto/">Candado para moto</a>: para que tu primera moto siga donde la dejaste.</li></ul></section>
<section aria-labelledby="s-fa2"><h2 id="s-fa2">Fichas de motos para el A2</h2>
<p>Motos que, según su ficha en MotoAlDía, se llevan con el A2 tal cual:</p>
${list(a2directo)}
<p>Motos que tienen versión limitada para el A2 (pregunta por ella al comprar y mira la ficha técnica de tu unidad):</p>
${list(a2limitada)}</section>
<section aria-labelledby="s-fa1"><h2 id="s-fa1">Fichas de 125 (A1 o B de más de 3 años)</h2>
${list(a1)}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p>
<p class="n">¿Buscas un detalle para quien acaba de sacarse el carné? <a href="/guias/regalos-para-moteros/">Regalos para moteros que empiezan</a>.</p></section>`,
    faq: [
      ['¿Qué moto puedo llevar con el A2?', 'Una de hasta 35 kW (algo menos de 47 CV) y con una relación potencia/peso de 0,2 kW/kg como máximo. Con el A2 también puedes llevar todo lo del A1 y del AM.'],
      ['¿Puedo llevar una moto grande limitada con el A2?', 'Sí, siempre que, una vez limitada, no pase de 35 kW ni de 0,2 kW/kg, y que la versión original no tenga más del doble de potencia (es decir, 70 kW como máximo).'],
      ['¿A qué edad puedo sacarme cada carné de moto?', 'AM, a los 15 años; A1, a los 16; A2, a los 18; A, a los 20.'],
      ['¿Cuánto tiempo tengo que tener el A2 para pasar al A?', 'Al menos 2 años. Luego haces un curso de acceso (3 h de teoría, 2 h en circuito y 4 h en vías abiertas) y, una vez superado, pides el A a la DGT. No hay examen.'],
      ['¿Puedo conducir una 125 con el carné de coche?', 'Sí, si tienes el permiso B desde hace más de 3 años. Vale para motos de la clase A1 (hasta 125 cm³, 11 kW y 0,1 kW/kg) y no tienes que hacer ningún examen.'],
      ['¿Puedo ir de viaje al extranjero en mi 125 con el carné B?', 'No. Esa habilitación solo vale dentro de España. Fuera necesitas el A1 o un permiso superior.'],
    ],
    fuentes: ['rd818', 'dgt', 'nota', 'b3', 'dgtmoto'],
    cta: cta('Lleva el mantenimiento de tu primera moto en MotoAlDía — gratis, sin registro', 'Avisos de ITV, seguro y revisiones, y el historial de tu moto en el móvil.'),
  });

  // ---------- Guía 3: rodaje ----------
  // Datos de los manuales oficiales leídos (14-12-2026). Páginas: numeración impresa.
  const src = (k, pag) => `<br><a class="n" href="${esc(F[k][1])}" rel="noopener" target="_blank">Manual, ${esc(pag)}</a>`;
  const oilAmz = amazonSearch ? amazonSearch('aceite moto 4 tiempos') : '';
  const affOil = /[?&]tag=motoaldia-21(&|$)/.test(oilAmz) ? `<h3>Aceite para el primer cambio</h3>
<p>Si te lo cambias tú o quieres tenerlo a mano para rellenar, compra el que pide tu manual: misma viscosidad (por ejemplo, 10W-30) y misma norma (por ejemplo, JASO MB). No vale cualquiera.</p>
<p class="aff"><a class="btn o2" href="${esc(oilAmz)}" target="_blank" rel="sponsored noopener" data-aff="Amazon" data-cat="aceite" data-umami-event="afiliado-clic" data-umami-event-tienda="Amazon" data-umami-event-cat="aceite">Buscar aceite de moto 4 tiempos en Amazon</a></p>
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
    return /[?&]tag=motoaldia-21(&|$)/.test(u) ? `<a class="btn${o2 ? ' o2' : ''}" href="${esc(u)}" target="_blank" rel="sponsored noopener" data-aff="Amazon" data-cat="${cat}" data-umami-event="afiliado-clic" data-umami-event-tienda="Amazon" data-umami-event-cat="${cat}">${esc(txt)}</a>` : '';
  };
  const gaugeBtns = amzBtn('manometro digital presion neumaticos moto', 'Buscar manómetro en Amazon', true) + amzBtn('inflador portatil neumaticos moto', 'Buscar inflador portátil en Amazon', true);
  const affGauge = gaugeBtns ? `<h3>Para medirla en casa</h3>
<p>Con un manómetro la mides en frío, sin tener que rodar hasta la gasolinera. Un inflador portátil te permite, además, añadir el aire que falte. Comprueba que sirve para la válvula de tu moto y que marca en la unidad de tu manual (bar, kPa o psi).</p>
<p class="aff">${gaugeBtns}</p>
<p class="n">Enlace de afiliado: si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>` : '';
  const presion = guia({
    slug: 'presion-neumaticos-moto', published: '2026-12-15', modified: '2026-12-22', checked: '15 de diciembre de 2026',
    fuentesNota: 'Presiones y consejos comprobados en los manuales y en las webs de los fabricantes el 15 de diciembre de 2026. Las páginas son las impresas en cada manual. Si el manual de tu moto dice otra cosa, manda tu manual.',
    h1: 'Presión de los neumáticos de la moto',
    title: 'Qué presión llevan los neumáticos de la moto | MotoAlDía',
    desc: 'La presión correcta es la del manual, no la del flanco. Ejemplos en bar de Honda, Yamaha y Kymco, cómo medirla en frío, cada cuánto y si cambia con pasajero.',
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
<p>Busca un cargador o mantenedor <b>para baterías de moto</b> y comprueba que sirve para el tipo de la tuya. La de la XMAX 250/300, por ejemplo, es sellada (VRLA), y Yamaha avisa de que un cargador convencional la daña.${src('yx300', 'XMAX 250/300, p. 8-28 y 9-5')} Más detalles en <a href="/guias/cargador-bateria-moto/">cómo elegir un cargador de batería para moto</a>.</p>
<p class="aff">${chargerBtn}</p>
<p class="n">Enlace de afiliado: si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>` : '';
  const invernaje = guia({
    slug: 'invernaje-moto', published: '2026-12-15', modified: '2026-12-22', checked: '15 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en los manuales oficiales, el BOE y la DGT el 15 de diciembre de 2026. Las páginas son las impresas en cada manual. Si el manual de tu moto dice otra cosa, manda tu manual.',
    h1: 'Cómo guardar la moto en invierno y volver a arrancarla',
    title: 'Guardar la moto en invierno: batería y gasolina | MotoAlDía',
    desc: 'Guarda la moto limpia, seca y con la batería fuera y cargada. Qué dicen Honda, Yamaha y Kymco sobre gasolina y ruedas, y qué mirar antes de volver a rodar.',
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
${affCharger}
<p class="n">¿Es para regalar? Mira los <a href="/guias/regalos-para-moteros/">regalos para moteros que empiezan</a>.</p></section>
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
<p>Límpiala con un producto para cadenas con juntas tóricas y engrásala con un lubricante específico. Nada de agua a presión, cepillos de alambre ni disolventes. Y que no caiga grasa en los frenos ni en los neumáticos. Aquí tienes <a href="/guias/engrasar-cadena-moto/">cada cuánto engrasarla y cómo hacerlo</a>.${src('hcb125', 'CB125R, p. 62')}</p></section>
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
<p>¿Sigue sin arrancar? Mira <a href="/guias/moto-no-arranca-en-frio/">qué hacer si la moto no arranca en frío</a>. Y si algo no te cuadra, llévala al taller antes de rodar.</p></section>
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

  // ---------- Guía 7: segunda mano ----------
  // Tasas, plazos y garantías leídos en DGT, BOE y webs oficiales de consumo y tributos (16-12-2026).
  // SIN cifra a propósito: porcentaje y plazo del impuesto de transmisiones (dependen de la comunidad autónoma).
  // Las listas «qué mirar» son consejo práctico nuestro, no norma: la guía lo dice.
  const usadaBtns = amzBtn('candado moto antirrobo', 'Buscar candado en Amazon', true, 'equipo') + amzBtn('manometro digital presion neumaticos moto', 'Buscar manómetro en Amazon', true) + amzBtn('aceite moto 4 tiempos', 'Buscar aceite de moto en Amazon', true, 'aceite');
  const affUsada = usadaBtns ? `<h3>Lo que suele hacer falta el primer día</h3>
<p>Un <b>candado</b>, un <b>manómetro</b> para medir la presión en frío y, si toca cambio, el <b>aceite</b> que pide tu manual. Antes de comprarlos, pregunta si el vendedor te deja alguno. Qué candado encaja con dónde vas a aparcar, en la guía de <a href="/guias/candado-moto/">cómo elegir candado</a>.</p>
<p class="aff">${usadaBtns}</p>
<p class="n">Enlace de afiliado: si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>` : '';
  const usada = guia({
    slug: 'moto-segunda-mano', published: '2026-12-16', modified: '2026-12-22', checked: '16 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en las fuentes oficiales el 16 de diciembre de 2026. Las tasas cambian: mira el importe en la DGT antes de pagar. Si la norma cambia, manda la fuente oficial. Esta guía es informativa y no sustituye a un asesor.',
    h1: 'Comprar una moto de segunda mano, paso a paso',
    title: 'Comprar moto de segunda mano: qué mirar y papeles',
    desc: 'Antes de pagar: informe completo de la DGT (8,67 €), moto con el motor frío y papeles que cuadren con el bastidor. Contrato, cambio de titular y garantía.',
    intro: 'Informe de la DGT, papeles, qué mirar, contrato, cambio de titularidad y garantía.',
    lead: '<b>Respuesta corta:</b> antes de pagar, pide el <b>informe completo de la DGT</b> (8,67 €), mira la moto <b>con el motor frío</b> y comprueba que los papeles cuadran con el bastidor. Firmad un <b>contrato</b> en todas sus hojas. Después, paga el impuesto de tu comunidad y pide el <b>cambio de titularidad</b>: tienes <b>30 días</b>. Si compras a un particular, puedes reclamar por defectos ocultos durante <b>6 meses</b>; si compras a un profesional, la garantía es de <b>1 año como mínimo</b>.',
    body: `<section aria-labelledby="s-inf"><h2 id="s-inf">Primero, el informe de la DGT</h2>
<p>Lo puede pedir cualquiera. Solo necesitas la matrícula, así que pídesela al vendedor antes de ir a verla.</p>
<div class="tw"><table><thead><tr><th scope="col">Informe</th><th scope="col">Qué cuenta</th><th scope="col">Precio</th></tr></thead><tbody>
<tr><td>Reducido</td><td>Primera matriculación en España y si hay algo que impida transferirla o circular</td><td>Gratis</td></tr>
<tr><td><b>Completo</b></td><td>Titular, número de titulares, historial de ITV, kilómetros, cargas y datos técnicos</td><td>8,67&nbsp;€</td></tr>
<tr><td>Datos técnicos</td><td>Identificación, potencia, masas e historial de ITV</td><td>8,67&nbsp;€</td></tr>
<tr><td>Cargas</td><td>Identificación y cargas que puedan afectar al cambio de titularidad</td><td>8,67&nbsp;€</td></tr>
</tbody></table></div>
<p><b>Cuál pedir:</b> empieza por el reducido, que es gratis. Si la moto te convence, saca el <b>completo</b> antes de dejar señal: es el que recomienda la DGT.</p>
<p><b>Cómo:</b> por internet (con certificado digital, DNI electrónico o Cl@ve) o en la app miDGT. El completo también se puede pedir en el 060 o en una oficina de Tráfico, con cita.</p>
<p><b>Qué mirar en él:</b></p>
<ul><li>Que el titular sea quien te la vende.</li>
<li>Que los kilómetros suban de una ITV a otra y cuadren con el cuadro.</li>
<li>Que no haya embargos, precintos ni reserva de dominio (una financiera que aún tiene derechos sobre la moto).</li></ul>
<p class="n">Fuente: ${ext('dgtinf')}. Importe de la tasa 4.1, comprobado el 16 de diciembre de 2026.</p></section>
<section aria-labelledby="s-pap"><h2 id="s-pap">Qué papeles pedir</h2>
<ul><li><b>Permiso de circulación</b> original.</li>
<li><b>Tarjeta ITV</b> (ficha técnica). El número de bastidor tiene que ser el mismo que el grabado en la moto.</li>
<li><b>Último informe de la ITV.</b> Una moto la pasa a los 4 años y después cada 2. Más en la <a href="/guias/itv-moto/">guía de la ITV de la moto</a>.</li>
<li><b>DNI del vendedor.</b> Si no es el titular, pide que te acredite por escrito que puede venderla.</li>
<li><b>Impuesto de circulación</b> del año anterior, pagado. La DGT lo exige para el cambio, igual que tener pagadas las multas de la moto.</li>
<li><b>Facturas de taller</b> y libro de mantenimiento, si los tiene. No son obligatorios, pero dicen mucho.</li>
<li><b>Manual y segunda llave.</b> Sin el manual te costará saber qué aceite o qué presión lleva.</li></ul>
<p><b>¿La puedes llevar tú?</b> Míralo antes de enamorarte. Si tienes el A2 y la moto está limitada, comprueba la limitación en la ficha técnica de esa unidad. Te lo contamos en la <a href="/guias/carne-a2-que-moto/">guía del carné A2</a>.</p>
<p class="n">Fuentes: ${ext('dgttra')} y ${ext('cresp')}.</p></section>
<section aria-labelledby="s-frio"><h2 id="s-frio">Qué mirar con la moto en frío</h2>
<p>Pide al vendedor que <b>no la arranque antes de que llegues</b>. Un motor ya caliente puede esconder un mal arranque. Queda de día y, si puedes, ve con alguien que sepa de motos.</p>
<ol><li><b>El bastidor:</b> compáralo con los papeles. Si parece limado o no cuadra, vete.</li>
<li><b>Golpes y caídas:</b> mira estriberas, manetas, puños, escape y topes de la dirección. Un arañazo no es grave; varias piezas torcidas, sí.</li>
<li><b>Fugas:</b> busca manchas de aceite o líquido en el motor, en las barras de la horquilla y en el suelo.</li>
<li><b>Neumáticos:</b> busca grietas, cortes o un desgaste raro. Si se ven los testigos de desgaste, Honda pide cambiarlos de inmediato.${src('hpcx', 'PCX125, p. 98')}</li>
<li><b>Frenos:</b> mira cuánto queda de pastilla y si los discos tienen escalón o surcos.</li>
<li><b>Cadena,</b> si la lleva: ni seca, ni oxidada, ni colgando.</li>
<li><b>Dirección:</b> gira el manillar de tope a tope. Tiene que ir suave, sin saltos.</li>
<li><b>Electricidad:</b> luces, intermitentes, bocina y testigos del cuadro.</li>
<li><b>Arranque:</b> arráncala tú, siempre al aire libre, porque el humo del escape puede matar. Tiene que coger el ralentí sin ruidos raros ni humo que no se va.</li></ol>
<p>Compara también los kilómetros del cuadro con los de la ITV.</p>
<p class="n">Es una lista práctica nuestra, no una norma. Varios puntos los recomienda también ${ext('cresp')}.</p></section>
<section aria-labelledby="s-mar"><h2 id="s-mar">Qué mirar en marcha</h2>
<p>Antes de probarla, confirma tres cosas: que tu carné vale para esa moto, que el <b>seguro está en vigor</b> y que te cubre a ti. Pídeselo por escrito al vendedor. Y ponte todo el equipo.</p>
<ul><li><b>Frena bien</b> con los dos frenos, sin vibraciones ni ruidos.</li>
<li><b>Va recta</b> en un tramo llano y despejado, con las manos en el manillar. Si tira hacia un lado, desconfía.</li>
<li><b>Acelera limpia,</b> sin tirones.</li>
<li><b>Cambia suave,</b> si tiene marchas: no se salta ninguna y el embrague no patina. En un scooter, sale sin temblar.</li>
<li><b>No deja testigos encendidos</b> en el cuadro al rodar.</li>
<li><b>Al volver,</b> mira otra vez si gotea algo.</li></ul>
<p><b>¿No te deja probarla o tienes dudas?</b> Propón llevarla a un taller de tu confianza antes de pagar. Si el vendedor se niega a todo, hay más motos.</p>
<p>En las <a href="/motos/">fichas de motos</a> tienes qué revisar de segunda mano en los modelos más matriculados.</p></section>
<section aria-labelledby="s-con"><h2 id="s-con">El contrato</h2>
<p>Hacedlo siempre por escrito. Tiene que llevar los <b>datos de la moto</b>, el <b>precio</b> y la <b>fecha y hora</b> de la firma, y los dos tenéis que <b>firmar todas las hojas</b>. Si vende una empresa, pide la factura.</p>
<p>Te recomendamos añadir:</p>
<ul><li>Nombre, DNI y domicilio de los dos.</li>
<li>Marca, modelo, matrícula, bastidor y kilómetros.</li>
<li>Los defectos que el vendedor conoce.</li>
<li>Que se vende sin cargas ni multas pendientes.</li>
<li>Qué se entrega: llaves, manual, facturas y accesorios.</li></ul>
<p><b>Si dejas señal,</b> que figure en el contrato y con recibo. Paga de una forma que deje rastro, como una transferencia.</p>
<p class="n">Fuentes: ${ext('compv')} y ${ext('cresp')}.</p></section>
<section aria-labelledby="s-tit"><h2 id="s-tit">El cambio de titularidad: quién hace qué</h2>
<div class="tw"><table><thead><tr><th scope="col">Quién</th><th scope="col">Qué hace</th><th scope="col">Plazo</th><th scope="col">Tasa</th></tr></thead><tbody>
<tr><td><b>Tú</b> (compras)</td><td>Pagar el impuesto y pedir el cambio de titularidad en la DGT</td><td>30 días</td><td>55,70&nbsp;€ (moto)<br>27,85&nbsp;€ (ciclomotor)</td></tr>
<tr><td><b>Quien vende</b></td><td>Notificar la venta a la DGT</td><td>10 días</td><td>8,67&nbsp;€</td></tr>
</tbody></table></div>
<p><b>Ojo: no circules todavía.</b> El Reglamento General de Vehículos dice que la moto no puede circular sin el permiso renovado a tu nombre. Pide el cambio cuanto antes y pregunta en el 060 cómo moverla mientras tanto.</p>
<p><b>Si se te pasan los 30 días,</b> la norma prevé inmovilizar la moto y abrir un expediente sancionador.</p>
<p><b>Qué necesitas:</b> el contrato o la factura, el justificante del impuesto, la tasa pagada y tu identificación. Se hace por internet o en Tráfico, con cita. En la oficina, la solicitud va firmada por los dos.</p>
<p><b>¿ITV caducada?</b> La DGT cambia el titular, pero no te renueva el permiso hasta que la moto la pase. Mejor que la pase el vendedor antes.</p>
<p><b>Si vendes tú,</b> notifícalo enseguida. Si no, sigues siendo el titular para Tráfico hasta que la moto se ponga a nombre de otra persona, y pueden seguir llegándote multas.</p>
<p>Todo el trámite, paso a paso, en la guía de la <a href="/guias/transferencia-moto/">transferencia de una moto</a>.</p>
<p class="n">Fuentes: ${ext('dgttra')}, ${ext('dgtnot')} y ${ext('rgv32')}. Tasas comprobadas el 16 de diciembre de 2026.</p></section>
<section aria-labelledby="s-itp"><h2 id="s-itp">El impuesto de transmisiones</h2>
<ul><li><b>Si compras a un particular,</b> pagas tú el Impuesto de Transmisiones Patrimoniales en la <b>comunidad autónoma donde vives</b>. Se usa el modelo 620 o el 621 y casi siempre se puede hacer por internet.</li>
<li><b>Si compras a un profesional,</b> la operación va con IVA y no pagas este impuesto. Guarda la factura.</li></ul>
<p><b>¿Cuánto es?</b> Depende de tu comunidad, así que no te damos un porcentaje: búscalo en la web de tributos de la tuya. Mira también el plazo y si hay alguna exención. Aunque no tengas que pagar, la DGT pide el justificante.</p>
<p><b>Hazlo antes de ir a Tráfico:</b> sin ese justificante no hay cambio de titularidad.</p>
<p class="n">Fuentes: ${ext('compv')}, ${ext('dgttra')} y ${ext('larioja')}.</p></section>
<section aria-labelledby="s-gar"><h2 id="s-gar">Qué garantía tienes</h2>
<div class="tw"><table><thead><tr><th scope="col"></th><th scope="col">A un particular</th><th scope="col">A un profesional</th></tr></thead><tbody>
<tr><td><b>Norma</b></td><td>Código Civil</td><td>Ley de Consumidores</td></tr>
<tr><td><b>Plazo</b></td><td>6 meses</td><td>3 años; se puede pactar menos, pero nunca menos de 1 año</td></tr>
<tr><td><b>Qué cubre</b></td><td>Defectos ocultos que ya existían antes de la venta</td><td>Faltas de conformidad que ya existían en la entrega</td></tr>
<tr><td><b>Qué puedes pedir</b></td><td>Deshacer la compra o una rebaja del precio</td><td>Reparación, rebaja o, si el fallo no es leve, deshacer la compra</td></tr>
</tbody></table></div>
<p><b>Entre particulares,</b> el vendedor responde aunque no conociera el defecto, pero no puedes exigirle la reparación. Si no hay acuerdo, toca ir al juzgado. Por eso compensa revisar bien antes.</p>
<p><b>Con un profesional,</b> si el fallo aparece en los dos primeros años se supone que ya estaba en la entrega, salvo prueba en contrario. En una moto usada, ese plazo también se puede acortar por pacto, sin bajar del de la garantía. Mira qué pone tu contrato.</p>
<p><b>Fíjate en quién firma como vendedor.</b> Si la tienda solo hace de intermediaria de un particular, pregunta por escrito qué garantía tienes.</p>
<p class="n">Fuentes: ${ext('cmad')}, ${ext('cresp')}, ${ext('trlcu')} y ${ext('garant')}.</p></section>
<section aria-labelledby="s-casa"><h2 id="s-casa">Ya es tuya: los primeros días</h2>
<ol><li><b>Seguro.</b> Es obligatorio para el propietario, aunque la moto esté parada. Contrátalo antes de moverla y no des por hecho que te cubre el del vendedor.</li>
<li><b>Aceite.</b> Si no hay factura del último cambio, cámbialo y empieza de cero. Mira cuál lleva en la <a href="/guias/aceite-moto/">guía del aceite</a>.</li>
<li><b>Neumáticos.</b> Ajusta la <a href="/guias/presion-neumaticos-moto/">presión en frío</a> a la de tu manual.</li>
<li><b>Frenos y líquidos.</b> Si no sabes cuándo se revisaron, pide una revisión en el taller.</li>
<li><b>Batería.</b> Pregunta cuántos años tiene. Yuasa habla de una vida media de 2 a 5 años y aconseja que la comprueben si pasa de 3 o arranca perezosa.<br><a class="n" href="${esc(F.yuasa[1])}" rel="noopener" target="_blank">Yuasa, cuándo cambiar la batería</a></li>
<li><b>Apúntalo todo.</b> Kilómetros de compra, ITV, seguro y último aceite: así empiezas con el historial limpio.</li></ol>
<p class="n">Sobre el seguro: ${ext('lrc')}.</p>
${affUsada}</section>
<section aria-labelledby="s-ale"><h2 id="s-ale">Señales para salir corriendo</h2>
<ul><li>Te mete prisa o te pide una señal sin haber visto la moto.</li>
<li>El precio es muchísimo más bajo que el de otras iguales.</li>
<li>No te da la matrícula ni te deja ver los papeles.</li>
<li>El titular es otra persona y no lo explica.</li>
<li>El bastidor no coincide o no se lee.</li></ul></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Qué revisar de segunda mano en algunos modelos muy matriculados:</p>
${list(pick(['honda-pcx125', 'kymco-agilitys125', 'yamaha-nmax125', 'yamaha-xmax125', 'yamaha-mt07', 'honda-forza125']))}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Qué informe de la DGT pido antes de comprar una moto?', 'El completo: cuesta 8,67 € e incluye titulares, historial de ITV, kilómetros y cargas. Antes puedes pedir el reducido, que es gratis y avisa de si hay algo que impida transferirla o circular.'],
      ['¿Cuánto tiempo tengo para cambiar la titularidad de la moto?', '30 días desde la firma del contrato. El vendedor tiene 10 días para notificar la venta. Hazlo cuanto antes: hasta que no tengas el permiso renovado, la moto no puede circular.'],
      ['¿Cuánto cuesta el cambio de titularidad de una moto?', 'La tasa de la DGT es de 55,70 € para una moto y de 27,85 € para un ciclomotor (dato comprobado el 16 de diciembre de 2026). Si compras a un particular, suma el impuesto de transmisiones de tu comunidad autónoma.'],
      ['¿Quién paga el impuesto de transmisiones, el comprador o el vendedor?', 'El comprador, en la comunidad autónoma donde vive. Si compras a un profesional, la operación va con IVA y no pagas este impuesto.'],
      ['¿Tengo garantía si compro la moto a un particular?', 'Sí, pero limitada: durante 6 meses responde de los defectos ocultos que ya existían antes de la venta. Puedes pedir deshacer la compra o una rebaja del precio, no exigir la reparación.'],
      ['¿Y si la compro en una tienda o concesionario?', 'La garantía legal es de 3 años, aunque en una moto usada se puede pactar un plazo menor, nunca inferior a 1 año desde la entrega.'],
      ['¿Puedo comprar una moto con la ITV caducada?', 'Sí, y la DGT puede cambiar el titular, pero no te renueva el permiso de circulación hasta que la moto pase la ITV. Lo más cómodo es que la pase el vendedor antes.'],
    ],
    fuentes: ['dgtinf', 'dgttra', 'dgtnot', 'rgv32', 'compv', 'larioja', 'trlcu', 'garant', 'cmad', 'cresp', 'lrc', 'hpcx', 'yuasa'],
    cta: cta('Estrena historial con tu moto usada en MotoAlDía — gratis, sin registro', 'Apunta los kilómetros, la ITV, el seguro y el último cambio de aceite, y lleva el historial de tu moto en el móvil.'),
  });

  // ---------- Guía 8: no arranca en frío ----------
  // Arranque y averías: manuales Honda (PCX125, CB650R/CBR650R) y Yamaha (XMAX 250/300). Batería: Yuasa y Exide.
  const frioBtn = amzBtn('cargador mantenedor bateria moto', 'Buscar mantenedor de batería en Amazon', true, 'bateria');
  const affFrio = frioBtn ? `<h3>Si vas a cargarla en casa</h3>
<p>Busca un cargador o mantenedor <b>para baterías de moto</b> y comprueba que sirve para el tipo de la tuya. Te lo explicamos en <a href="/guias/cargador-bateria-moto/">cómo elegir un cargador de batería para moto</a>.</p>
<p class="aff">${frioBtn}</p>
<p class="n">Enlace de afiliado: si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>` : '';
  const web = (k, txt) => `<br><a class="n" href="${esc(F[k][1])}" rel="noopener" target="_blank">${esc(txt)}</a>`;
  const frio = guia({
    slug: 'moto-no-arranca-en-frio', published: '2026-12-16', modified: '2026-12-22', checked: '16 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en los manuales oficiales y en las webs de los fabricantes de baterías el 16 de diciembre de 2026. Las páginas son las impresas en cada manual. Si el manual de tu moto dice otra cosa, manda tu manual.',
    h1: 'La moto no arranca en frío: qué hacer, paso a paso',
    title: 'La moto no arranca en frío: qué hacer | MotoAlDía',
    desc: 'Si la moto no arranca en frío, mira primero la batería. Qué comprobar según el ruido que hace, cómo cargarla y qué no hacer, según Honda, Yamaha y Yuasa.',
    intro: 'Qué mirar según el ruido que hace, cómo cargar la batería y qué no hacer.',
    lead: '<b>Respuesta corta:</b> si la moto no arranca en frío, <b>mira primero la batería</b>, sobre todo si el motor de arranque gira despacio o no gira. Si gira con fuerza y aun así no arranca, comprueba la gasolina, los testigos del cuadro y los pasos de arranque. Pulsa el botón <b>5 segundos como mucho</b> y espera 10 antes de repetir.',
    body: `<section aria-labelledby="s-rui"><h2 id="s-rui">¿Qué hace cuando pulsas el botón?</h2>
<p>El ruido te dice por dónde empezar:</p>
<div class="tw"><table><thead><tr><th scope="col">Qué pasa</th><th scope="col">Qué mirar primero</th></tr></thead><tbody>
<tr><td><b>Nada</b>, el motor de arranque no gira</td><td>Pasos de arranque, botón rojo de parada, fusible, cables de la batería y batería</td></tr>
<tr><td><b>Gira despacio</b></td><td>Bornes de la batería y carga</td></tr>
<tr><td><b>Gira con fuerza</b>, pero no arranca</td><td>Gasolina, testigos del cuadro y bujía (en el taller)</td></tr>
</tbody></table></div>
<p class="n">Resumen de los apartados de averías de ${ext('hpcx')} (p. 122), ${ext('hcb650')} (p. 147) y ${ext('yx300')} (p. 8-33).</p></section>
<section aria-labelledby="s-min"><h2 id="s-min">Lo primero: un minuto de comprobaciones</h2>
<p>Pasa más de lo que parece, y no cuesta nada mirarlo:</p>
<ol><li><b>Botón rojo de parada:</b> en la posición de marcha, si tu moto lo lleva.${src('hcb650', 'CB650R y CBR650R, p. 90')}</li>
<li><b>Caballete lateral:</b> subido. En la PCX125, con él bajado no arranca.${src('hpcx', 'PCX125, p. 71')}</li>
<li><b>Scooter:</b> aprieta la maneta del freno trasero mientras pulsas.${src('hpcx', 'PCX125, p. 72')}</li>
<li><b>Moto con marchas:</b> en punto muerto, con la luz N encendida.${src('hcb650', 'CB650R y CBR650R, p. 90')}</li>
<li><b>Gasolina:</b> que haya de verdad.</li>
<li><b>Testigos:</b> si se queda encendido el de avería del motor, llama al taller.${src('hpcx', 'PCX125, p. 122')}</li></ol></section>
<section aria-labelledby="s-arr"><h2 id="s-arr">Cómo intentarlo sin agotar la batería</h2>
<p>Insistir sin parar es la forma más rápida de quedarte sin batería. Esto es lo que pide Honda en la CB650R y la CBR650R:${src('hcb650', 'CB650R y CBR650R, p. 90 y 91')}</p>
<ol><li>Da el contacto y pulsa el botón de arranque <b>sin tocar el acelerador</b>.</li>
<li>Si no arranca en <b>5 segundos</b>, quita el contacto y espera <b>10 segundos</b>. Así la batería recupera tensión.</li>
<li>Repite con el acelerador <b>un poquito abierto</b>, unos 3 mm.</li></ol>
<p>En la PCX125, Honda da los mismos tiempos: 5 segundos como mucho y 10 de espera.${src('hpcx', 'PCX125, p. 71 a 73')}</p>
<p><b>¿Sigue sin arrancar?</b> Los dos manuales tienen un paso más, con el acelerador abierto a fondo. Cambia según la moto, así que síguelo con el tuyo delante.</p></section>
<section aria-labelledby="s-frio"><h2 id="s-frio">Por qué pasa justo cuando hace frío</h2>
<p>La batería pierde fuerza y, a la vez, al motor le cuesta más girar, porque el aceite está más espeso. Exide, fabricante de baterías, calcula que <b>a 0 °C una batería cargada ha perdido cerca de un tercio de su fuerza de arranque</b>.${web('exide', 'Exide, consejos de invierno (habla de baterías de coche)')}</p>
<p>Por eso una batería floja puede aguantar todo el verano y fallar la primera mañana de helada. Si la usas a diario y solo haces trayectos cortos, vigílala más.</p></section>
<section aria-labelledby="s-bat"><h2 id="s-bat">Cómo saber si es la batería</h2>
<ul><li><b>Por el sonido.</b> Yamaha lo resume así: si el motor de arranque gira rápido, la batería está bien; si gira despacio, revisa los cables y cárgala.${src('yx300', 'XMAX 250/300, p. 8-33')}</li>
<li><b>Por las luces.</b> Yuasa aconseja recargarla si las luces pierden fuerza o el arranque suena flojo.${web('yuasag', 'Yuasa, mantenimiento de la batería')}</li>
<li><b>Con un voltímetro.</b> Mídela con la moto apagada. Yuasa pide recargarla <b>por debajo de 12,4 V</b>. Esa cifra es para baterías de plomo, no para las de litio.${web('yuasag', 'Yuasa, mantenimiento de la batería')}</li>
<li><b>Por los bornes.</b> Con el contacto quitado, mira que los cables no estén flojos ni tengan polvillo blanco o verdoso.</li></ul>
<p><b>¿Cargarla o cambiarla?</b> Cárgala primero. Si después de cargarla no se recupera, Honda pide consultar al concesionario.${src('hpcx', 'PCX125, p. 141')} Yuasa habla de una vida media de 2 a 5 años y aconseja comprobarla si pasa de 3.${web('yuasa', 'Yuasa, cuándo cambiar la batería')}</p></section>
<section aria-labelledby="s-car"><h2 id="s-car">Cómo cargarla bien</h2>
<ol><li><b>Usa un cargador para motos.</b> Uno de coche puede sobrecalentar la batería y dañarla para siempre.${src('hpcx', 'PCX125, p. 141')}</li>
<li><b>Sácala de la moto antes de cargarla,</b> como pide Honda. Primero se suelta el cable negativo; al montarla, primero va el positivo.${src('yx300', 'XMAX 250/300, p. 8-28')}</li>
<li><b>Mira qué tipo es.</b> La de la XMAX 250/300 es sellada (VRLA) y un cargador convencional la daña.${src('yx300', 'XMAX 250/300, p. 8-28')}</li>
<li><b>Cárgala en un sitio ventilado,</b> sin chispas ni cigarrillos cerca. Desprende hidrógeno, que es explosivo.${src('hpcx', 'PCX125, p. 93')}</li></ol>
<p>Si está hinchada, rajada o pierde líquido, no la cargues: llévala al taller.</p>
${affFrio}
<p class="n">🎁 ¿Lo quieres regalar o pedir a los Reyes? Mira los <a href="/guias/regalos-para-moteros/">regalos para moteros que empiezan</a>.</p></section>
<section aria-labelledby="s-no"><h2 id="s-no">Lo que no debes hacer</h2>
<ul><li><b>Arrancarla con pinzas desde un coche.</b> Honda no lo recomienda: puede dañar el sistema eléctrico de la moto.${src('hpcx', 'PCX125, p. 141')}${src('hcb650', 'CB650R y CBR650R, p. 159')}</li>
<li><b>Probar una y otra vez en un garaje cerrado.</b> Cuando arranque, soltará monóxido de carbono: no se ve, no huele y puede matar. Sácala fuera.${src('hpcx', 'PCX125, p. 4 y 5')}</li>
<li><b>Poner un fusible de más amperios.</b> Usa siempre el que marca el manual. Si el nuevo se funde enseguida, al taller.${src('yx300', 'XMAX 250/300, p. 8-28')}</li></ul></section>
<section aria-labelledby="s-tal"><h2 id="s-tal">Cuándo llamar al taller o a la asistencia</h2>
<ul><li>La batería está cargada y sigue sin arrancar.</li>
<li>Se queda encendido el testigo de avería del motor.</li>
<li>Huele mucho a gasolina o ves una fuga. No sigas probando.</li>
<li>Se funde el fusible otra vez.</li></ul>
<p>Mira también si tu seguro incluye asistencia en casa: no todas las pólizas la tienen.</p></section>
<section aria-labelledby="s-pre"><h2 id="s-pre">Para que no te vuelva a pasar</h2>
<ul><li><b>Mantenla cargada.</b> Yuasa aconseja recargarla si la moto lleva más de dos semanas parada.${web('yuasag', 'Yuasa, mantenimiento de la batería')}</li>
<li><b>Que no se quede vacía con helada.</b> Una batería descargada se congela a unos −3 °C y puede rajarse; cargada del todo, aguanta mucho más frío.${web('yuasaw', 'Yuasa, la batería en invierno')}</li>
<li><b>Usa el aceite de tu manual.</b> El primer número (el 10 de 10W-30) indica cómo se comporta en frío. Te lo contamos en la <a href="/guias/aceite-moto/">guía del aceite</a>.</li>
<li><b>¿Va a estar parada semanas?</b> Sigue la guía para <a href="/guias/invernaje-moto/">guardar la moto en invierno</a>.</li>
<li><b>¿Vas a rodar con helada?</b> Lee antes <a href="/guias/moto-frio-hielo/">cómo conducir la moto con frío o hielo</a>.</li></ul></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Aceite y mantenimiento de algunas de las más matriculadas:</p>
${list(pick(['honda-pcx125', 'yamaha-nmax125', 'kymco-agilitys125', 'yamaha-xmax125', 'honda-sh125i', 'yamaha-mt07']))}
<p class="n">Las instrucciones de esta guía salen de los manuales citados. Si tu moto es otra, busca en el suyo el apartado «El motor no arranca». <a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Por qué mi moto no arranca en frío pero en caliente sí?', 'Lo primero que hay que mirar es la batería. Con frío pierde fuerza y al motor le cuesta más girar, así que una batería floja falla antes por la mañana. Si está cargada y sigue pasando, llévala al taller.'],
      ['¿Cuánto tiempo puedo pulsar el botón de arranque?', 'Honda indica 5 segundos como máximo. Si no arranca, quita el contacto y espera 10 segundos antes de repetir, para que la batería recupere tensión.'],
      ['¿Puedo arrancar la moto con pinzas desde un coche?', 'Honda no lo recomienda, porque puede dañar el sistema eléctrico de la moto. Es mejor cargar la batería con un cargador para motos o llamar a la asistencia.'],
      ['¿Con cuántos voltios hay que cargar la batería de la moto?', 'Yuasa pide recargarla cuando baja de 12,4 V. Mídela con la moto apagada. Vale para baterías de plomo de 12 V; en las de litio, sigue las instrucciones de su fabricante.'],
      ['¿Cuánto dura la batería de una moto?', 'Yuasa habla de una vida media de 2 a 5 años. Si la tuya pasa de 3 o la moto arranca perezosa, pide que la comprueben.'],
      ['El motor de arranque gira, pero la moto no arranca. ¿Qué miro?', 'Repasa los pasos de arranque, comprueba que hay gasolina y mira si se queda encendido el testigo de avería del motor. Si está encendido, Honda pide llevarla al concesionario cuanto antes.'],
    ],
    fuentes: ['hpcx', 'hcb650', 'yx300', 'yuasag', 'yuasaw', 'yuasa', 'exide'],
    cta: cta('Que la batería no te pille por sorpresa — gratis, sin registro', 'Apunta en MotoAlDía cuándo la cambiaste y te recuerda cuándo toca revisarla, junto con la ITV, el seguro y el aceite.'),
  });

  // ---------- Guía 9: ITV desfavorable ----------
  const art = (n) => `<br><a class="n" href="${esc(F.rd920[1])}" rel="noopener" target="_blank">Real Decreto 920/2017, ${esc(n)}</a>`;
  const desfav = guia({
    slug: 'itv-desfavorable-moto', published: '2026-12-20', modified: '2026-12-20', checked: '20 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en el texto consolidado del Real Decreto 920/2017 (BOE) el 20 de diciembre de 2026. Las tarifas y la forma de pedir cita dependen de cada estación y comunidad autónoma. Si la norma cambia, manda la fuente oficial.',
    h1: 'ITV desfavorable en la moto: qué hacer y qué plazo tienes',
    title: 'ITV desfavorable en la moto: qué hacer y plazo | MotoAlDía',
    desc: 'Si la ITV de tu moto sale desfavorable, tienes 2 meses para repararla y volver. Mientras, solo puedes ir al taller y a la estación. Qué hacer, paso a paso.',
    intro: 'Qué significa cada resultado, el plazo de 2 meses y qué hacer, paso a paso.',
    lead: '<b>Respuesta corta:</b> si la ITV de tu moto sale <b>desfavorable</b>, tienes <b>2 meses</b> para reparar los defectos graves y volver a pasarla. Mientras tanto, la moto <b>solo puede circular para ir al taller y a la estación</b>. Si sale <b>negativa</b>, no puede circular en absoluto: se mueve en grúa o remolque.',
    body: `<section aria-labelledby="s-res"><h2 id="s-res">Los resultados de la ITV, de un vistazo</h2>
<p>Lo que decide el resultado es el defecto más serio que encuentren:</p>
<div class="tw"><table><thead><tr><th scope="col">Resultado</th><th scope="col">¿Puedes circular?</th><th scope="col">Qué hacer</th></tr></thead><tbody>
<tr><td><b>Favorable</b><br>sin defectos o solo leves (DL)</td><td>Sí</td><td>Arregla los leves en 2 meses. No hay que volver.</td></tr>
<tr><td><b>Desfavorable</b><br>algún defecto grave (DG)</td><td>Solo al taller y a la estación</td><td>Repara y vuelve en 2 meses.</td></tr>
<tr><td><b>Negativa</b><br>algún defecto muy grave (DMG)</td><td>No: en grúa o remolque</td><td>Repara y vuelve en 2 meses.</td></tr>
</tbody></table></div>
<p class="n">Real Decreto 920/2017, artículos 9 y 11. Las motos y los ciclomotores siguen las mismas reglas.</p></section>
<section aria-labelledby="s-def"><h2 id="s-def">Qué significa cada tipo de defecto</h2>
<ul><li><b>Leve (DL):</b> no afecta de forma significativa a la seguridad ni al medio ambiente.</li>
<li><b>Grave (DG):</b> reduce la seguridad de la moto o pone en riesgo a otros.</li>
<li><b>Muy grave (DMG):</b> es un riesgo directo e inmediato para la seguridad vial.</li></ul>
<p>Varios defectos en la misma pieza pueden sumar y subir de categoría.${art('artículo 9')}</p></section>
<section aria-labelledby="s-pasos"><h2 id="s-pasos">Qué hacer, paso a paso</h2>
<ol><li><b>Lee el informe con calma.</b> La estación te da una copia impresa con cada defecto y su calificación.${art('artículo 10')}</li>
<li><b>Apunta la fecha de hoy.</b> Los 2 meses cuentan desde esta primera inspección.${art('artículo 11')}</li>
<li><b>Lleva la moto al taller.</b> Con desfavorable puedes ir rodando, pero directo y sin desvíos. Con negativa, en grúa o remolque.</li>
<li><b>Repara todo lo del informe,</b> también los defectos leves.</li>
<li><b>Vuelve a la ITV antes de que pasen los 2 meses.</b> Puedes ir a la misma estación o a otra.${art('artículo 11, apartado 8')}</li></ol>
<p>Una bombilla fundida o un catadióptrico roto a veces se cambian en casa siguiendo el manual. Los frenos, la dirección o la suspensión, siempre en el taller.</p></section>
<section aria-labelledby="s-seg"><h2 id="s-seg">Cómo es la segunda inspección</h2>
<p>En la segunda visita revisan otra vez las piezas que tenían defectos. Si encuentran otros nuevos, también cuentan para el resultado.${art('artículo 11, apartado 6')}</p>
<p>Si sale favorable, te dan la pegatina V-19 y listo. Más detalles en la <a href="/guias/itv-moto/">guía de la ITV de la moto</a>.</p></section>
<section aria-labelledby="s-plazo"><h2 id="s-plazo">¿Y si se pasan los 2 meses?</h2>
<p>No es el fin del mundo, pero sale peor: ya no basta con revisar lo que falló y te harán la <b>inspección completa</b> otra vez. Eso, sin contar la posible sanción.${art('artículo 11, apartado 4')}</p>
<p>Además, la DGT apunta en su registro que la moto no puede circular.${art('artículo 11, apartado 5')} Si te paran, lo verán.</p></section>
<section aria-labelledby="s-rec"><h2 id="s-rec">Si no estás de acuerdo con el resultado</h2>
<p>Cada comunidad autónoma tiene un procedimiento para corregir resultados que sean claramente incorrectos.${art('artículo 10')} Pregunta en la propia estación cómo reclamar. Mientras tanto, cumple el plazo.</p></section>
<section aria-labelledby="s-pre"><h2 id="s-pre">Para que no te pase la próxima vez</h2>
<ul><li><b>Neumáticos:</b> revisa el dibujo y la presión. Lo tienes en la <a href="/guias/presion-neumaticos-moto/">guía de la presión de los neumáticos</a>.</li>
<li><b>Luces:</b> enciende todas antes de ir, también los intermitentes y la luz de freno con cada maneta.</li>
<li><b>Papeles:</b> lleva el seguro en vigor y la ficha técnica.</li>
<li><b>¿Moto de segunda mano?</b> Mira su historial de ITV antes de comprarla, como explicamos en la <a href="/guias/moto-segunda-mano/">guía de segunda mano</a>.</li></ul></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Neumáticos, aceite y mantenimiento de las motos más matriculadas:</p>
${list(motos.slice(0, 6))}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Cuánto tiempo tengo para volver a la ITV si sale desfavorable?', 'Dos meses como máximo, contados desde la primera inspección desfavorable. Si vuelves más tarde, te hacen la inspección completa otra vez.'],
      ['¿Puedo circular con la moto si la ITV sale desfavorable?', 'Solo para llevarla al taller y para volver a la estación. Para cualquier otra cosa, la moto no puede circular.'],
      ['¿Qué diferencia hay entre ITV desfavorable y negativa?', 'Desfavorable significa que hay algún defecto grave: puedes ir rodando al taller y a la estación. Negativa significa que hay algún defecto muy grave: la moto no puede circular y hay que moverla en grúa o remolque.'],
      ['¿Tengo que volver a la misma estación de ITV?', 'No. Puedes volver a la misma o a otra estación, la que elijas.'],
      ['¿Qué pasa con los defectos leves?', 'La ITV sale favorable, pero tienes que repararlos en 2 meses como mucho. No hace falta volver a la estación para demostrarlo.'],
      ['En la segunda inspección, ¿revisan toda la moto?', 'Revisan las piezas que tenían defectos. Si ven otros nuevos, también cuentan. Si vuelves fuera de plazo, la inspección es completa.'],
    ],
    fuentes: ['rd920', 'adm'],
    cta: cta('Que no se te pase el plazo: MotoAlDía te avisa — gratis, sin registro', 'Apunta en MotoAlDía la fecha de tu ITV y la app te recuerda la siguiente. También el seguro, las revisiones y lo que toca cambiar.'),
  });

  // ---------- Guía 10: regalos para moteros que empiezan ----------
  // Obligaciones y consejos: BOE, DGT, OCU, Eurofins y administracion.gob.es (21-12-2026).
  // Sin precios ni modelos concretos a propósito: los botones son búsquedas, no recomendaciones de un producto.
  const regBtn = (q, txt) => { const b = amzBtn(q, txt, true, 'equipo'); return b ? `\n<p class="aff">${b}</p>` : ''; };
  const regAviso = amzBtn('guantes moto homologados', 'x', true, 'equipo') ? `<p class="n"><b>Enlaces de afiliado:</b> si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>` : '';
  const regTb = (q) => { const b = amzBtn(q, 'Ver en Amazon', true, 'equipo'); return b ? '<br>' + b.replace('class="btn o2"', 'class="btn o2" style="padding:5px 8px;margin:6px 0 0;font-size:13px;line-height:1.25"') : ''; };
  // Estilo solo de esta página: en el móvil, cada regalo en una fila con el botón a la derecha (Diseño y vídeo 2, 22-12-2026).
  const REG_CSS = '@media(max-width:600px){nav.bc [aria-current]{display:none}h1{font-size:28px}.lead{font-size:17px}.tr thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.tr table,.tr tbody{display:block}.tr tr{display:grid;grid-template-columns:1fr auto;column-gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--line)}.tr tr:last-child{border:0;padding-bottom:0}.tr td{padding:0;border:0;color:var(--mute);font-size:14px}.tr td:first-child{display:contents}.tr td:first-child br{display:none}.tr td b{grid-column:1;color:var(--ink);font-size:17px}.tr td:nth-child(2),.tr td:nth-child(3){grid-column:1}.tr td:nth-child(2)::before{content:"¿Necesitas su talla? "}.tr .btn{grid-column:2;grid-row:1/4;margin:0!important;padding:12px!important;font-size:14px!important;background:var(--y);color:#1B2023}}';
  const regalos = guia({
    slug: 'regalos-para-moteros', published: '2026-12-21', modified: '2026-12-24', checked: '21 de diciembre de 2026',
    fuentesNota: 'Datos comprobados el 21 de diciembre de 2026. La selección de ideas es nuestra; las obligaciones, las normas y los plazos salen de estas fuentes. Si la norma cambia, manda la fuente oficial.',
    h1: 'Regalos para moteros: ideas para Reyes que aciertan',
    title: 'Regalos para moteros: ideas para Reyes que aciertan | MotoAlDía',
    ogImage: 'https://motoaldia.es/img/og-regalos.png',
    css: REG_CSS,
    desc: 'Regalos para moteros novatos que sí se usan: guantes, manómetro, candado, mantenedor de batería y más. Qué etiqueta mirar, cómo acertar la talla y qué evitar.',
    intro: 'Ideas que sí se usan, qué etiqueta mirar, cómo acertar la talla y qué evitar.',
    lead: '<b>Respuesta corta:</b> unos <b>guantes con etiqueta EN 13594</b>. Si no sabes su talla, un <b>manómetro</b>, un <b>candado</b> o un <b>mantenedor de batería</b>.',
    body: `<p class="n">🎁 ¿El motero eres tú? <a href="/lista-reyes/" data-umami-event="lista-reyes-clic" data-umami-event-origen="guia-regalos">Haz tu lista de Reyes</a> y mándasela a tu familia por WhatsApp.</p>
<section aria-labelledby="s-tab"><h2 id="s-tab">Qué regalar, de un vistazo</h2>
${regAviso}<div class="tw tr"><table><thead><tr><th scope="col">Regalo</th><th scope="col">¿Necesitas su talla?</th><th scope="col">Qué comprobar</th></tr></thead><tbody>
<tr><td><b>Guantes</b>${regTb('guantes moto invierno EN 13594')}</td><td>Sí</td><td>Etiqueta EN 13594</td></tr>
<tr><td><b>Manómetro</b>${regTb('manometro digital presion neumaticos moto')}</td><td>No</td><td>Que sirva para válvula de moto</td></tr>
<tr><td><b>Candado</b>${regTb('candado moto antirrobo')}</td><td>No</td><td>Que encaje en su moto</td></tr>
<tr><td><b>Mantenedor de batería</b>${regTb('cargador mantenedor bateria moto')}</td><td>No</td><td>Que sea para su tipo de batería</td></tr>
<tr><td><b>Kit para la cadena</b>${regTb('kit limpieza cadena moto')}</td><td>No</td><td>Que su moto lleve cadena</td></tr>
<tr><td><b>Braga para el cuello</b>${regTb('braga cuello moto invierno')}</td><td>No</td><td>Que quepa bajo el casco</td></tr>
<tr><td><b>Chaqueta</b></td><td>Sí</td><td>Clase EN 17092</td></tr>
<tr><td><b>Casco</b></td><td>Sí, y probárselo</td><td>Homologación R22</td></tr>
</tbody></table></div></section>
<section aria-labelledby="s-gua"><h2 id="s-gua">Guantes: el regalo que además es obligatorio</h2>
<p>Desde el 1 de octubre de 2026, conductor y pasajero de moto o ciclomotor tienen que llevar <b>guantes de protección en vías interurbanas</b>. En ciudad no son obligatorios, pero las manos se agradecen igual.${web('rd518', 'Real Decreto 518/2026, artículo 118')} Todo lo obligatorio, en la <a href="/guias/equipacion-obligatoria-moto/">equipación obligatoria para ir en moto</a>.</p>
<ul><li><b>La etiqueta.</b> Busca por dentro la norma <b>EN 13594</b>. Hay nivel 1 y nivel 2; el 2 protege más y lleva el puño más largo.${web('ocug', 'OCU, cómo elegir guantes de moto')}</li>
<li><b>La talla.</b> Mide el contorno de la mano por debajo de los nudillos. De 20 a 22 cm suele ser una talla 8 o M. Cada marca tiene su tabla: mírala.${web('ocug', 'OCU, cómo elegir guantes de moto')}</li>
<li><b>La época.</b> Los hay de invierno y de verano. En Reyes, los de invierno se estrenan al día siguiente. Todo lo que hay que mirar, en la guía de <a href="/guias/guantes-moto-invierno/">guantes de moto de invierno</a>.</li></ul>
<p>Truco para no estropear la sorpresa: mira la talla en la etiqueta de unos guantes que ya use.</p>${regBtn('guantes moto invierno EN 13594', 'Buscar guantes de invierno en Amazon')}</section>
<section aria-labelledby="s-sin"><h2 id="s-sin">Regalos que no necesitan talla</h2>
<h3>Manómetro para los neumáticos</h3>
<p>Pequeño y útil. Le sirve para medir la presión en casa, con la goma fría, que es como hay que hacerlo. Si no sabe por dónde empezar, pásale la <a href="/guias/presion-neumaticos-moto/">guía de la presión de los neumáticos</a>.</p>${regBtn('manometro digital presion neumaticos moto', 'Buscar manómetro en Amazon')}
<h3>Candado</h3>
<p>Para el que aparca en la calle. Hay candados de disco, cadenas y candados en U. Si es de disco, comprueba que entra en el suyo, y mejor con un cable de aviso para no arrancar con él puesto. Cuál le encaja, en la guía de <a href="/guias/candado-moto/">cómo elegir candado para la moto</a>.</p>${regBtn('candado moto antirrobo', 'Buscar candado en Amazon')}
<h3>Mantenedor de batería</h3>
<p>Si la moto pasa semanas parada en el garaje, este es su regalo. Tiene que ser <b>para baterías de moto</b> y para el tipo que lleva la suya, y hace falta un enchufe cerca. Qué mirar, en la guía de <a href="/guias/cargador-bateria-moto/">cómo elegir un cargador de batería</a>. Se entiende mejor con la <a href="/guias/invernaje-moto/">guía para guardar la moto en invierno</a>.</p>${regBtn('cargador mantenedor bateria moto', 'Buscar mantenedor de batería en Amazon')}
<h3>Kit para limpiar y engrasar la cadena</h3>
<p>Limpiador, cepillo y lubricante. Antes, mira su moto: <b>la mayoría de los scooters no lleva cadena</b>. Si la lleva, el producto debe ser apto para cadenas con retenes (juntas tóricas). Aquí explicamos <a href="/guias/engrasar-cadena-moto/">cada cuánto se engrasa y cómo</a>.${web('hcb125', 'Honda CB125R, manual, p. 62')}</p>${regBtn('kit limpieza cadena moto', 'Buscar kit de cadena en Amazon')}
<h3>Braga para el cuello</h3>
<p>Un detalle pequeño que en enero se usa a diario. La DGT recomienda la braga o el cuello polar contra el frío.${web('dgtmoto', 'DGT, viaja seguro en moto')}</p>${regBtn('braga cuello moto invierno', 'Buscar braga de cuello en Amazon')}</section>
<section aria-labelledby="s-cha"><h2 id="s-cha">Si el presupuesto da para más</h2>
<h3>Chaqueta con protecciones</h3>
<p>Fíjate en la clase de la norma <b>EN 17092</b> que pone en la etiqueta:${web('eurof', 'Eurofins, normas de la ropa de moto')}</p>
<ul><li><b>AAA:</b> la que más protege.</li><li><b>AA:</b> protección intermedia.</li><li><b>A:</b> uso ligero, lo mínimo.</li><li><b>B:</b> aguanta el roce como la A, pero viene sin protectores de impacto.</li><li><b>C:</b> solo sirve para sujetar protectores, con otra prenda.</li></ul>
<h3>Airbag</h3>
<p>Regalazo, pero no lo compres a ciegas. La DGT apoya una guía con un catálogo de modelos que cumplen los requisitos legales: comprueba que la marca y el modelo están ahí. Y que sea compatible con su chaqueta.${web('dgtair', 'DGT, airbag para motoristas')}</p></section>
<section aria-labelledby="s-cas"><h2 id="s-cas">¿Y un casco?</h2>
<p>Buen regalo, mala sorpresa: <b>tiene que probárselo</b>. Mejor id juntos a la tienda o regala un vale. La DGT da estos consejos:${web('dgtmoto', 'DGT, viaja seguro en moto')}</p>
<ul><li>Mide la cabeza por encima de las cejas y de las orejas: 54 cm son una talla 54.</li>
<li>Si duda entre dos tallas, la más ajustada.</li>
<li>Para carretera, mejor integral.</li>
<li><b>Nunca de segunda mano:</b> no sabes si ha tenido un golpe.</li></ul>
<p>Tiene que estar homologado según el Reglamento R22 de Naciones Unidas: lleva una etiqueta con una «E» y un número.${web('rd518', 'Real Decreto 518/2026, artículo 118')}</p></section>
<section aria-labelledby="s-no"><h2 id="s-no">Lo que mejor no regalar</h2>
<ul><li><b>Guantes o chaquetas «estilo motero»</b> sin etiqueta de protección. Son moda, no equipación.</li>
<li><b>Aceite, pastillas o neumáticos a ojo.</b> Cada moto pide los suyos. Si quieres ir por ahí, mira antes <a href="/motos/">la ficha de su moto</a> y su manual.</li>
<li><b>Pegatinas o pintura para el casco.</b> La DGT aconseja no pintarlo ni ponerle adhesivos.${web('dgtmoto', 'DGT, viaja seguro en moto')}</li></ul></section>
<section aria-labelledby="s-dev"><h2 id="s-dev">Por si no aciertas: los cambios</h2>
<ul><li><b>Comprado por internet a una tienda:</b> en general hay 14 días naturales para devolverlo desde que lo recibes. Si lo compras con mucha antelación, el plazo puede acabar antes de Reyes: pregunta si lo amplían por Navidad.</li>
<li><b>Comprado en tienda física:</b> si no tiene ningún defecto, la ley no obliga a cambiarlo. Muchas tiendas lo hacen: pregunta el plazo y guarda el tique.</li>
<li><b>Hecho a medida o personalizado:</b> no tiene esos 14 días.</li></ul>
<p class="n">Fuente: ${ext('devol')}.</p></section>
<section aria-labelledby="s-gra"><h2 id="s-gra">Un regalo gratis</h2>
<p>¿Acaba de estrenar carné o moto? Mándale la guía de <a href="/guias/carne-a2-que-moto/">qué moto puede llevar con su carné</a> o la del <a href="/guias/rodaje-moto-nueva/">rodaje de una moto nueva</a>. No cuesta nada y le quita un montón de dudas.</p></section>`,
    faq: [
      ['¿Qué le regalo a alguien que acaba de sacarse el carné de moto?', 'Unos guantes de moto con etiqueta EN 13594 si conoces su talla. Si no, algo que no la necesite: un manómetro, un candado, una braga para el cuello o un mantenedor de batería.'],
      ['¿Son obligatorios los guantes de moto en España?', 'Sí, en vías interurbanas y desde el 1 de octubre de 2026, tanto para quien conduce como para el pasajero. En todo tipo de vías es obligatorio, además, el calzado cerrado que cubra todo el pie.'],
      ['¿Es buena idea regalar un casco?', 'Sí, pero no por sorpresa: tiene que probárselo. La DGT aconseja elegir la talla más ajustada si hay duda y no comprar nunca un casco de segunda mano.'],
      ['¿Cómo sé si unos guantes son de moto de verdad?', 'Busca en la etiqueta interior la norma EN 13594 y el nivel, 1 o 2. Si no aparece, no cuentes con que protejan en una caída.'],
      ['¿Qué le regalo a alguien que tiene un scooter?', 'Guantes, candado, manómetro, braga para el cuello o mantenedor de batería. El kit de cadena no: la mayoría de los scooters no lleva cadena.'],
      ['¿Se puede devolver un regalo de moto?', 'Si se compró por internet a una tienda, en general hay 14 días naturales desde que se recibe. En tienda física depende de lo que ofrezca cada comercio, salvo que el producto tenga un defecto.'],
    ],
    fuentes: ['rd518', 'dgtvul', 'dgtmoto', 'dgtair', 'ocug', 'eurof', 'devol', 'hcb125'],
    cta: cta('Otro regalo que no cuesta nada: MotoAlDía — gratis, sin registro', 'Le recuerda la ITV, el seguro y las revisiones, y guarda el historial de su moto en el móvil.'),
  });

  // ---------- Guía 11: engrasar la cadena ----------
  // Leído en los manuales oficiales el 21-12-2026. Yamaha acepta queroseno y D.I.D lo desaconseja: se cuentan las dos cosas.
  const cadBtn = amzBtn('limpiador y lubricante cadena moto juntas toricas', 'Buscar kit de cadena en Amazon', true, 'cadena');
  const affCad = cadBtn ? `<p class="aff">${cadBtn}</p>
<p class="n">Enlace de afiliado: si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>` : '';
  const cadena = guia({
    slug: 'engrasar-cadena-moto', published: '2026-12-21', modified: '2026-12-22', checked: '21 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en los manuales y en la web de D.I.D el 21 de diciembre de 2026. Las páginas son las impresas en cada manual. Si el manual de tu moto dice otra cosa, manda tu manual.',
    h1: 'Cada cuánto engrasar la cadena de la moto (y cómo se hace)',
    title: 'Cada cuánto engrasar la cadena de la moto y con qué',
    desc: 'La cadena de la moto se engrasa cada 800 o 1.000 km, y siempre después de lavarla o de rodar con lluvia. Cómo limpiarla, qué usar y cómo medir la holgura.',
    intro: 'Cada cuántos kilómetros, cómo limpiarla, qué producto usar y cómo medir la holgura.',
    lead: '<b>Respuesta corta:</b> la cadena se engrasa <b>cada 800 o 1.000 km</b>, según los manuales de Honda y Yamaha que hemos leído, y <b>también después de lavar la moto o de rodar con lluvia</b>. Límpiala antes, usa un lubricante para cadenas con juntas tóricas y hazlo siempre con el <b>motor apagado</b>. Si tienes un scooter, lo más seguro es que no lleve cadena.',
    body: `<section aria-labelledby="s-cua"><h2 id="s-cua">Cada cuántos kilómetros, según el manual</h2>
<div class="tw"><table><thead><tr><th scope="col">Moto</th><th scope="col">Revisar y engrasar</th><th scope="col">Holgura</th></tr></thead><tbody>
<tr><td>Honda CB125R (2018)${src('hcb125', 'p. 55 y 90')}</td><td>Cada 1.000 km</td><td>30–40 mm</td></tr>
<tr><td>Honda CB650R y CBR650R${src('hcb650', 'p. 112 y 138')}</td><td>Cada 1.000 km</td><td>43–48 mm</td></tr>
<tr><td>Yamaha YZF-R125 (2021)${src('yr125', 'p. 6-6 y 6-26')}</td><td>Cada 1.000 km y tras lavado, lluvia o zonas húmedas</td><td>30–40 mm</td></tr>
<tr><td>Yamaha MT-07 (manual de 2014)${src('ymt07', 'p. 6-5 y 6-23')}</td><td>Cada 800 km y tras lavado, lluvia o zonas mojadas</td><td>51–56 mm</td></tr>
</tbody></table></div>
<p class="n">Son ejemplos: ni los kilómetros ni la holgura valen para otra moto. Los tuyos están en la tabla de mantenimiento de tu manual.</p>
<h3>Cuándo toca antes</h3>
<ul><li><b>Si ha llovido o la has lavado.</b> Sécala y engrásala cuanto antes, para que no se oxide. Yamaha añade el mar y las carreteras con sal.${src('ymt07', 'MT-07, p. 7-3')}</li>
<li><b>Si la ves seca.</b> Kawasaki no espera a los kilómetros: en la Z900 pide engrasarla tras la lluvia o cuando se reseque.${src('kz900', 'Z900, p. 127')}</li>
<li><b>Si ruedas por polvo.</b> Con polvo o humedad se gasta más rápido.${src('yr125', 'YZF-R125, p. 6-27')}</li>
<li><b>Si la vas a guardar.</b> Engrásala antes de dejarla parada. Tienes el resto de pasos en la guía de <a href="/guias/invernaje-moto/">invernaje</a>.</li></ul></section>
<section aria-labelledby="s-como"><h2 id="s-como">Cómo limpiarla y engrasarla, paso a paso</h2>
<ol><li><b>Motor apagado y punto muerto.</b> La rueda se gira con la mano, nunca con el motor: la cadena puede atraparte los dedos. Si no tienes caballete que levante la rueda, avanza la moto poco a poco.</li>
<li><b>Limpia.</b> Paño seco y limpiador para cadenas con juntas tóricas, o detergente neutro. Si está muy sucia, un cepillo suave.${src('hcb125', 'CB125R, p. 63')}</li>
<li><b>Seca.</b> El lubricante va sobre la cadena limpia y seca.</li>
<li><b>Engrasa.</b> Poca cantidad, a los dos lados de los rodillos, dando la vuelta completa a la cadena. Después, quita lo que sobre con un paño.${src('kz900', 'Z900, p. 127')}</li>
<li><b>Mira los frenos y los neumáticos.</b> No puede quedar ni una gota: con grasa, ni frenan ni agarran.${src('hcb125', 'CB125R, p. 63')}</li></ol></section>
<section aria-labelledby="s-que"><h2 id="s-que">Qué producto usar y cuáles no</h2>
<p>Muchas cadenas llevan unas gomitas entre los eslabones: las <b>juntas tóricas</b> (o retenes, <i>O-ring</i> y <i>X-ring</i> en los envases). Guardan la grasa de dentro, y un producto malo las estropea. Busca en el bote que sea apto para ellas.</p>
<ul><li><b>Sí:</b> lubricante para cadenas con juntas tóricas. Si no lo encuentras, Honda acepta aceite de engranajes SAE 80 o 90.${src('hcb125', 'CB125R, p. 63')}</li>
<li><b>No:</b> gasolina, benceno, cepillo de alambre, limpiadores abrasivos, vapor ni agua a presión.${src('hcb125', 'CB125R, p. 63')}</li>
<li><b>No en Yamaha:</b> aceite de motor. Puede dañar las juntas.${src('yr125', 'YZF-R125, p. 6-27 y 6-28')}</li></ul>
<h3>¿Y el queroseno?</h3>
<p>Aquí no se ponen de acuerdo. Yamaha dice que limpies la cadena con queroseno y un cepillo blando.${src('yr125', 'YZF-R125, p. 6-27')}</p>
<p>D.I.D, que fabrica cadenas, no lo recomienda para ninguna. Si dudas, un limpiador apto para juntas tóricas te evita el problema.${web('didf', 'D.I.D, preguntas frecuentes')}</p>
${affCad}
<p class="n">🎁 ¿Lo quieres regalar o pedir a los Reyes? Mira los <a href="/guias/regalos-para-moteros/">regalos para moteros que empiezan</a>.</p></section>
<section aria-labelledby="s-hol"><h2 id="s-hol">Cómo saber si está floja o tensa</h2>
<p>La holgura es lo que sube y baja la cadena cuando la empujas con el dedo. Así se mide en la CB125R y la CB650R:${src('hcb125', 'CB125R, p. 90')}${src('hcb650', 'CB650R y CBR650R, p. 138')}</p>
<ol><li>Moto en el caballete lateral, en suelo firme y llano, en punto muerto y con el motor apagado.</li>
<li>Empuja el tramo de abajo y mide cuánto se mueve. El punto exacto donde se mide cambia según la moto.</li>
<li>Avanza un poco la moto y repite. Si en unos sitios está floja y en otros tensa, puede haber eslabones agarrotados: al taller.</li></ol>
<p><b>No salgas con la cadena muy floja.</b> Honda pone el tope en 50 mm en la CB125R y en 53 mm en la CB650R. Una holgura incorrecta puede hacer que la cadena se salga o se rompa.${src('yr125', 'YZF-R125, p. 6-26')}</p>
<p>Si hay que ajustarla y no lo has hecho nunca, que lo haga el taller: Honda lo recomienda, porque hacen falta herramientas y dejar la rueda bien alineada.${src('hcb125', 'CB125R, p. 91')}</p></section>
<section aria-labelledby="s-cam"><h2 id="s-cam">Cuándo hay que cambiarla</h2>
<p>Engrasar no arregla una cadena gastada. Llévala al taller si ves esto:${src('hcb125', 'CB125R, p. 62')}</p>
<ul><li>Rodillos dañados, pasadores flojos o eslabones deformados.</li>
<li>Falta alguna junta tórica.</li>
<li>Dientes gastados o rotos en el piñón o la corona.</li></ul>
<p>Una cadena nueva con piñones gastados se estropea enseguida. Por eso D.I.D pide cambiar cadena y piñones a la vez.${web('didf', 'D.I.D, preguntas frecuentes')}</p>
<p>¿Estás mirando una moto usada? Fíjate también en esto: te lo contamos en la guía de <a href="/guias/moto-segunda-mano/">segunda mano</a>.</p></section>
<section aria-labelledby="s-sco"><h2 id="s-sco">¿Y si tengo un scooter?</h2>
<p>La mayoría de los scooters llevan <b>correa y variador</b>, no cadena, y la correa <b>no se engrasa</b>. Se revisa y se cambia por kilómetros, en el taller. Si no sabes qué lleva tu moto, míralo en su <a href="/motos/">ficha</a>, en «Transmisión».</p></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos con cadena</h2>
${list(pick(['yamaha-mt07', 'honda-cb500', 'kawasaki-z900', 'yamaha-mt03', 'kawasaki-z650', 'honda-cb750hornet']))}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Cada cuántos kilómetros se engrasa la cadena de la moto?', 'Cada 1.000 km en las Honda CB125R, CB650R y CBR650R y en la Yamaha YZF-R125, y cada 800 km en la Yamaha MT-07 (manual de 2014). Mira la tabla de mantenimiento de tu manual.'],
      ['¿Hay que engrasar la cadena después de la lluvia?', 'Sí. Yamaha y Kawasaki lo piden en sus manuales, aunque no hayan pasado los kilómetros. Sécala antes de engrasarla. Después de lavar la moto, lo mismo.'],
      ['¿Puedo engrasar la cadena sin limpiarla?', 'Mejor no. Honda pide quitar la suciedad antes de aplicar el lubricante. Si está sucia, pásale un limpiador apto para juntas tóricas y sécala.'],
      ['¿Puedo usar aceite de motor para la cadena?', 'Yamaha lo prohíbe, porque puede dañar las juntas tóricas. Usa un lubricante para cadenas con juntas tóricas. Honda acepta aceite de engranajes SAE 80 o 90 si no lo encuentras.'],
      ['¿Puedo engrasar la cadena con el motor en marcha?', 'No. Es peligroso: la cadena puede atraparte los dedos. Apaga el motor, pon punto muerto y gira la rueda con la mano.'],
      ['¿Los scooters llevan cadena?', 'La mayoría no: llevan correa y variador, y la correa no se engrasa. Se revisa y se cambia por kilómetros en el taller.'],
    ],
    fuentes: ['hcb125', 'hcb650', 'yr125', 'ymt07', 'kz900', 'didf'],
    cta: cta('¿Cuándo la engrasaste por última vez? MotoAlDía te lo recuerda — gratis, sin registro', 'Apunta el engrase y tus kilómetros y la app te dice cuándo toca otra vez, junto con el aceite, la ITV y el seguro.'),
  });

  // ---------- Guía: conducir con frío o hielo ----------
  const hielo = guia({
    slug: 'moto-frio-hielo', published: '2026-12-22', modified: '2026-12-22', checked: '22 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en la DGT, el BOE y Michelin el 22 de diciembre de 2026. Muchos consejos de la DGT sobre hielo y nieve son para todos los vehículos; donde habla solo de motos, lo decimos.',
    h1: 'Conducir la moto con frío o hielo: cómo hacerlo sin sustos',
    title: 'Conducir la moto con frío o hielo: consejos de la DGT | MotoAlDía',
    desc: 'Con hielo, frenar puede costar hasta 10 veces más distancia. Cuándo dejar la moto en casa, dónde aparece el hielo, cómo frenar y cómo abrigarte, según la DGT.',
    intro: 'Cuándo no salir, dónde aparece el hielo, cómo frenar y cómo abrigarte.',
    lead: '<b>Respuesta corta:</b> si hay hielo en la carretera, lo más seguro es <b>dejar la moto en casa</b>: la DGT avisa de que sobre hielo la distancia de frenado puede ser <b>hasta 10 veces mayor</b>. Si no te queda otra, ve <b>muy despacio</b>, deja <b>5 o 6 segundos</b> con el de delante, <b>sin frenazos ni giros bruscos</b>, y abrígate bien <b>manos y pies</b>, que son lo primero que se enfría.',
    body: `<section aria-labelledby="s-ant"><h2 id="s-ant">Antes de salir: ¿cojo la moto hoy?</h2>
<p>Con temperaturas en torno a 0 °C puede haber <b>placas de hielo</b>, y la nieve que lleva tiempo en el suelo puede estar helada.${web('dgtadv', 'DGT, conducción en condiciones adversas')}</p>
<ul><li><b>Mira el estado de las carreteras</b> antes de salir, como pide la DGT.${web('dgtadv', 'DGT, conducción en condiciones adversas')}</li>
<li><b>Si hay hielo o nieve, mejor otro transporte.</b> La DGT da sus consejos de nieve para el motorista al que «le sorprende una nevada o no tiene más remedio».${web('dgt268', 'Revista DGT n.º 268, nieve y hielo')}</li>
<li><b>Presión de los neumáticos, en frío.</b> La cifra del fabricante es con la rueda fría; no saques aire con la rueda caliente para que cuadre.${web('michUK', 'Michelin, preguntas frecuentes')} Tienes los pasos en la guía de la <a href="/guias/presion-neumaticos-moto/">presión de los neumáticos</a>.</li>
<li><b>Batería.</b> Con frío pierde fuerza. Si por la mañana le cuesta, mira <a href="/guias/moto-no-arranca-en-frio/">qué hacer si la moto no arranca en frío</a>.</li>
<li><b>Sal con tiempo.</b> Con prisa se frena tarde y se tumba más en las curvas: justo lo que no quieres con el suelo frío.</li></ul></section>
<section aria-labelledby="s-don"><h2 id="s-don">Dónde aparece el hielo</h2>
<p>La DGT pide reconocer los tramos helados con antelación, para no tener que frenar encima. Estas son sus pistas:${web('dgtnav', 'DGT, Operación Navidad, apartado 4.7')}</p>
<ul><li><b>Zonas blanquecinas de escarcha</b> junto a la calzada.</li>
<li><b>Mucha humedad con sol brillante.</b></li>
<li><b>Hielo en los cristales</b> de los coches aparcados: si lo hay ahí, puede haberlo en el asfalto.</li></ul>
<p>Además, en moto, ojo con las <b>pinturas del suelo</b> (pasos de peatones, flechas, líneas): algunas son muy resbaladizas. Y con la gravilla, la arena o el aceite.${web('dgtmoto', 'DGT, viaja seguro en moto')}</p></section>
<section aria-labelledby="s-con"><h2 id="s-con">Cómo conducir si el suelo está frío o helado</h2>
<ol><li><b>Despacio y con margen.</b> Con nieve o hielo, deja al menos <b>5 o 6 segundos</b> con el vehículo de delante.${web('dgtadv', 'DGT, conducción en condiciones adversas')} Cuenta desde que pasa por un punto fijo hasta que pasas tú.</li>
<li><b>Todo suave.</b> Nada de acelerones, frenazos, cambios de dirección bruscos ni adelantamientos.${web('dgtnav', 'DGT, Operación Navidad, apartado 4.7')}</li>
<li><b>Frena antes de la curva,</b> con la moto recta. Inclinada, la rueda se bloquea antes. Usa los dos frenos, de forma progresiva y con tiempo.${web('dgtmoto', 'DGT, viaja seguro en moto')}</li>
<li><b>Si pisas una placa de hielo:</b> no frenes de golpe, suelta el gas poco a poco y deja que la moto pierda velocidad sola. Si tienes que corregir la dirección, con movimientos cortos y suaves.${web('dgtadv', 'DGT, conducción en condiciones adversas')}</li>
<li><b>En bajada,</b> mete una marcha más corta antes de la pendiente y no vayas con el freno pisado todo el rato.${web('dgtadv', 'DGT, conducción en condiciones adversas')}</li></ol>
<h3>Si te pilla la nieve</h3>
<p>Para las motos, la DGT pide ir a <b>muy poca velocidad</b>, dejar <b>mucha distancia delante, detrás y a los lados</b>, usar <b>sobre todo el freno trasero</b> y seguir las <b>rodadas</b> de los coches de delante. Y refugiarte del frío en cuanto puedas.${web('dgt268', 'Revista DGT n.º 268, nieve y hielo')}</p>
<p class="n">Con nieve que dificulte la circulación no se puede adelantar, y no te acerques a las quitanieves.${web('dgtadv', 'DGT, conducción en condiciones adversas')}</p></section>
<section aria-labelledby="s-rop"><h2 id="s-rop">Cómo abrigarte</h2>
<p>El cuerpo se enfría primero por <b>manos y pies</b>: ahí es donde más merece la pena gastar. Y con las manos heladas cuesta más frenar y embragar.${web('dgtmoto', 'DGT, viaja seguro en moto')}</p>
<ul><li><b>Guantes de invierno</b> que te dejen mover bien los dedos. Desde el 1 de octubre de 2026, los guantes de protección son <b>obligatorios en vías interurbanas</b>.${web('rd518', 'Real Decreto 518/2026, artículo 118')} Qué etiqueta mirar, en la guía de <a href="/guias/guantes-moto-invierno/">guantes de moto de invierno</a>.</li>
<li><b>Botas</b> que cubran pie y tobillo, mejor de cuero.${web('dgtmoto', 'DGT, viaja seguro en moto')}</li>
<li><b>Braga o cuello polar</b>, para el cuello y el aire. La máscara de neopreno, solo si hace muchísimo frío.${web('dgtmoto', 'DGT, viaja seguro en moto')}</li>
<li><b>Chaqueta y pantalón</b> de manga y pernera larga, que también protegen de la hipotermia.${web('dgtmoto', 'DGT, viaja seguro en moto')}</li>
<li><b>Que te vean.</b> En invierno anochece antes: colores claros o reflectantes y las luces de cruce siempre encendidas.${web('dgtmoto', 'DGT, viaja seguro en moto')}</li>
<li><b>Si además llueve,</b> mira qué ponerte en la guía de <a href="/guias/ropa-lluvia-moto/">ropa de lluvia para moto</a>.</li></ul>
<p class="n">🎁 ¿Lo quieres regalar o pedir a los Reyes? Mira los <a href="/guias/regalos-para-moteros/">regalos para moteros que empiezan</a>.</p></section>
<section aria-labelledby="s-sco"><h2 id="s-sco">Si vas en scooter al trabajo</h2>
<p>Lo de arriba vale igual: la carretera helada no distingue entre una moto grande y un scooter de 125. Tres costumbres que ayudan en los trayectos de cada día:</p>
<ul><li><b>Mira la previsión la noche antes</b> y ten pensado otro transporte para los días de helada.</li>
<li><b>Los primeros minutos, más suave.</b> Aún no sabes cómo está el suelo ese día: tantea la frenada con calma, en recto y sin nadie detrás.</li>
<li><b>Apunta el mantenimiento.</b> Con frío, unos neumáticos gastados o una batería floja se notan más. MotoAlDía te avisa de cuándo toca cada cosa.</li></ul></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Neumáticos y mantenimiento de algunas de las más matriculadas:</p>
${list(pick(['honda-pcx125', 'yamaha-nmax125', 'honda-sh125i', 'yamaha-xmax125', 'yamaha-mt07', 'honda-cb500']))}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Es peligroso ir en moto con hielo?', 'Sí. Según la DGT, sobre hielo la distancia de frenado puede ser hasta 10 veces mayor. Si hay hielo en tu ruta, lo más seguro es usar otro transporte.'],
      ['¿Qué hago si piso una placa de hielo con la moto?', 'No frenes de golpe. Suelta el gas poco a poco, deja que la moto pierda velocidad sola y, si tienes que corregir la dirección, hazlo con movimientos cortos y suaves.'],
      ['¿Qué distancia de seguridad dejo con hielo o nieve?', 'La DGT recomienda al menos 5 o 6 segundos con el vehículo de delante cuando hay nieve o hielo.'],
      ['¿Qué freno uso en moto sobre nieve?', 'La DGT recomienda a los motoristas usar sobre todo el freno trasero, con suavidad, ir muy despacio y seguir las rodadas de los coches de delante.'],
      ['¿Cómo sé si hay hielo en la carretera?', 'Fíjate en la escarcha blanca junto a la calzada, en el hielo de los cristales de los coches y en los días húmedos con sol brillante. Con temperaturas cerca de 0 °C, cuenta con que puede haber placas.'],
      ['¿Son obligatorios los guantes de moto en invierno?', 'Los guantes de protección son obligatorios en vías interurbanas desde el 1 de octubre de 2026, en invierno y en verano, para el conductor y el pasajero.'],
    ],
    fuentes: ['dgtadv', 'dgtnav', 'dgt268', 'dgtmoto', 'rd518', 'michUK'],
    cta: cta('Que el frío no te pille con la moto a medias — MotoAlDía, gratis y sin registro', 'Apunta tus kilómetros y la app te avisa de neumáticos, batería, aceite, ITV y seguro antes de que toque.'),
  });

  // ---------- Guía 13: transferencia de una moto ----------
  // Plazos y obligaciones: Reglamento General de Vehículos, arts. 32 y 33. Tasas: Ministerio del Interior (22-12-2026).
  // Sin porcentajes del impuesto de transmisiones a propósito: depende de cada comunidad autónoma.
  const transf = guia({
    slug: 'transferencia-moto', published: '2026-12-22', modified: '2026-12-22', checked: '22 de diciembre de 2026',
    fuentesNota: 'Plazos comprobados en el Reglamento General de Vehículos (artículos 32 y 33) y tasas en la web del Ministerio del Interior el 22 de diciembre de 2026. El impuesto de transmisiones depende de tu comunidad autónoma. Si la norma cambia, manda la fuente oficial.',
    h1: 'Transferencia de una moto: pasos, plazos y cuánto cuesta',
    title: 'Transferencia de una moto: pasos, plazos y tasa | MotoAlDía',
    desc: 'Transferir una moto: quien vende avisa a Tráfico en 10 días y quien compra pide el cambio en 30. Tasa DGT: 55,70 € (ciclomotor, 27,85 €). Paso a paso.',
    intro: 'Quién hace qué, plazos de 10 y 30 días, la tasa, el impuesto y qué puede frenarla.',
    lead: '<b>Respuesta corta:</b> en la transferencia de una moto entre particulares, <b>quien vende</b> notifica la venta a Tráfico en <b>10 días</b> y <b>quien compra</b> paga el impuesto de su comunidad y pide el cambio de titularidad en <b>30 días</b>. También podéis hacerlo <b>los dos juntos</b>, en un solo trámite. La tasa de la DGT es de <b>55,70&nbsp;€</b> por una moto y de <b>27,85&nbsp;€</b> por un ciclomotor.',
    body: `<section aria-labelledby="s-qui"><h2 id="s-qui">Quién hace qué</h2>
<div class="tw"><table><thead><tr><th scope="col">Quién</th><th scope="col">Qué hace</th><th scope="col">Plazo</th></tr></thead><tbody>
<tr><td><b>Quien vende</b></td><td>Notifica la venta a la Jefatura de Tráfico</td><td>10 días</td></tr>
<tr><td><b>Quien compra</b></td><td>Paga el impuesto y pide el cambio de titularidad y el permiso de circulación a su nombre</td><td>30 días</td></tr>
<tr><td><b>Los dos juntos</b></td><td>Presentan una sola solicitud y el cambio se hace de una vez</td><td>—</td></tr>
</tbody></table></div>
<p class="n">Reglamento General de Vehículos, artículo 32.${web('rgv32', 'BOE, texto consolidado')}</p></section>
<section aria-labelledby="s-cue"><h2 id="s-cue">Cuánto cuesta</h2>
<div class="tw"><table><thead><tr><th scope="col">Concepto</th><th scope="col">Moto</th><th scope="col">Ciclomotor</th></tr></thead><tbody>
<tr><td>Tasa de la DGT por el cambio de titularidad</td><td>55,70&nbsp;€ (código 1.5)</td><td>27,85&nbsp;€ (código 1.2)</td></tr>
<tr><td>Impuesto de transmisiones (si compras a un particular)</td><td colspan="2">Depende de tu comunidad autónoma</td></tr>
</tbody></table></div>
<p>La tasa la publica el Ministerio del Interior y puede cambiar de un año a otro: el importe exacto te sale al pagarla.${web('tasas', 'Interior, tasas de Tráfico')}</p>
<p><b>El impuesto</b> lo paga quien compra, en la comunidad donde vive, con el modelo 620 o el 621. No te damos un porcentaje porque cambia según la comunidad: míralo en su web de tributos. Si compras a una tienda, la venta va con IVA y no pagas este impuesto.${web('compv', 'administracion.gob.es, compraventa de vehículos')}</p></section>
<section aria-labelledby="s-com"><h2 id="s-com">Si compras: paso a paso</h2>
<ol><li><b>Antes de pagar, pide el informe de la DGT</b> con la matrícula. Te dice si hay algo que impida la transferencia. Lo explicamos en la <a href="/guias/moto-segunda-mano/">guía para comprar una moto de segunda mano</a>.</li>
<li><b>Firmad un contrato de compraventa</b> con los datos de los dos, la matrícula, el bastidor, el precio, la fecha y la hora. Los 30 días cuentan desde la compra.</li>
<li><b>Contrata el seguro</b> antes de mover la moto. Es obligatorio y no des por hecho que te cubre el del vendedor.${web('lrc', 'Ley del seguro del automóvil, artículo 2')}</li>
<li><b>Paga el impuesto de transmisiones</b> en tu comunidad y guarda el justificante.</li>
<li><b>Paga la tasa de la DGT</b> y pide el cambio de titularidad, por internet o en Tráfico con cita.${web('dgttra', 'DGT, transferencia de un vehículo')}</li>
<li><b>Recibe el permiso de circulación a tu nombre.</b> Hasta tenerlo, el reglamento dice que la moto no puede circular.${web('rgv32', 'Reglamento General de Vehículos, artículo 32')}</li></ol>
<p><b>Si se te pasan los 30 días,</b> la norma prevé inmovilizar la moto y abrir un expediente sancionador. No lo apures.</p></section>
<section aria-labelledby="s-ven"><h2 id="s-ven">Si vendes: protégete</h2>
<ul><li><b>Notifica la venta en 10 días.</b> Si no lo haces, sigues siendo el titular para Tráfico, y te pueden llegar las multas del nuevo dueño.${web('dgtnot', 'DGT, notificación de venta')}</li>
<li><b>Guarda una copia del contrato</b> con la fecha y la hora de la entrega.</li>
<li><b>Da de baja tu seguro</b> cuando la moto ya no sea tuya, según diga tu póliza.</li>
<li><b>Si la vendes a una tienda de compraventa,</b> lo que se pide es la <b>baja temporal por transmisión</b>, también en 10 días desde la entrega.${web('rgv32', 'Reglamento General de Vehículos, artículo 33')}</li></ul></section>
<section aria-labelledby="s-fre"><h2 id="s-fre">Qué puede frenar la transferencia</h2>
<div class="tw"><table><thead><tr><th scope="col">Situación</th><th scope="col">Qué pasa</th></tr></thead><tbody>
<tr><td><b>Reserva de dominio</b> (moto financiada sin terminar de pagar) o hipoteca</td><td>No se cambia el titular hasta que se cancela o hay consentimiento de quien la tiene a su favor</td></tr>
<tr><td><b>Embargo</b></td><td>No impide el cambio, pero la DGT se lo comunica a quien compra</td></tr>
<tr><td><b>ITV caducada</b></td><td>Se cambia el titular, pero no te dan el permiso de circulación hasta pasar la ITV</td></tr>
<tr><td><b>Siniestro total</b> con daños en elementos de seguridad</td><td>Hace falta una ITV favorable posterior al siniestro</td></tr>
</tbody></table></div>
<p class="n">Reglamento General de Vehículos, artículo 32, apartados 7 y 8.${web('rgv32', 'BOE, texto consolidado')} Cómo va la ITV, en la <a href="/guias/itv-moto/">guía de la ITV de la moto</a>.</p></section>
<section aria-labelledby="s-esp"><h2 id="s-esp">Otros casos</h2>
<ul><li><b>Compras a una tienda:</b> tienes igualmente <b>30 días</b> desde la compra para poner la moto a tu nombre. Muchas tiendas hacen el trámite por ti: pregúntalo y pide que conste.${web('rgv32', 'Reglamento General de Vehículos, artículo 33')}</li>
<li><b>Herencia:</b> si fallece el titular, quien tenga la moto lo notifica en <b>90 días</b>, y quien la herede tiene otros <b>90 días</b> para pedir el permiso a su nombre.${web('rgv32', 'Reglamento General de Vehículos, artículo 32')}</li>
<li><b>Ciclomotor:</b> los pasos son los mismos; cambia la tasa, que es más baja.</li></ul></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Qué revisar de segunda mano en algunas de las más matriculadas:</p>
${list(pick(['honda-pcx125', 'yamaha-nmax125', 'kymco-agilitys125', 'yamaha-xmax125', 'yamaha-mt07', 'honda-cb500']))}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Cuánto cuesta la transferencia de una moto?', 'La tasa de la DGT es de 55,70 € para una moto y de 27,85 € para un ciclomotor (Ministerio del Interior, comprobado el 22 de diciembre de 2026). Si compras a un particular, suma el impuesto de transmisiones de tu comunidad autónoma.'],
      ['¿Quién tiene que hacer la transferencia, el comprador o el vendedor?', 'Los dos tienen algo que hacer: quien vende notifica la venta en 10 días y quien compra pide el cambio de titularidad en 30 días. También podéis presentar una solicitud conjunta.'],
      ['¿Cuántos días hay para hacer la transferencia de una moto?', '30 días desde la compra para quien compra. Quien vende tiene 10 días para notificar la venta.'],
      ['¿Puedo circular con la moto mientras se hace la transferencia?', 'El Reglamento General de Vehículos dice que la moto no puede circular sin el permiso de circulación a nombre del nuevo titular. Pide el cambio cuanto antes.'],
      ['¿Se puede transferir una moto con la ITV caducada?', 'Sí: la DGT cambia el titular, pero no expide el permiso de circulación hasta que la moto pase la ITV.'],
      ['¿Qué pasa si el vendedor no notifica la venta?', 'Sigue figurando como titular para Tráfico hasta que la moto se ponga a nombre de otra persona, y le pueden llegar multas que no son suyas.'],
    ],
    fuentes: ['rgv32', 'tasas', 'dgttra', 'dgtnot', 'compv', 'lrc'],
    cta: cta('Estrena tu moto en MotoAlDía — gratis, sin registro', 'Apunta la ITV, el seguro y los kilómetros de compra, y la app te avisa de cada cosa antes de que toque.'),
  });

  // ---------- Guía 14: cargador de batería ----------
  // Leído el 22-12-2026: manuales de Honda (PCX125) y Yamaha (XMAX 250/300), Yuasa (FAQ, manual del cargador de 1 A, web del Reino Unido) y la circular MC 23-03 de Kawasaki.
  // Sin marcas ni modelos de cargador a propósito: los botones son búsquedas, no recomendaciones.
  const carBtns = amzBtn('cargador mantenedor bateria moto 12V automatico', 'Buscar cargador para moto en Amazon', true, 'bateria') + amzBtn('cargador bateria litio LiFePO4 moto 12V', 'Buscar cargador para litio en Amazon', true, 'bateria');
  const affCar = carBtns ? `<p class="n"><b>Enlaces de afiliado:</b> los botones abren una búsqueda en Amazon, no un modelo concreto. Si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>
<p class="aff">${carBtns}</p>` : '';
  const cargador = guia({
    slug: 'cargador-bateria-moto', published: '2026-12-22', modified: '2026-12-22', aff: affCar, checked: '22 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en los manuales oficiales y en los documentos de Yuasa y Kawasaki el 22 de diciembre de 2026. Las páginas son las impresas en cada manual. Si el manual de tu moto o el de tu cargador dicen otra cosa, mandan ellos.',
    h1: 'Cargador de batería para moto: cuál elegir y cómo usarlo',
    title: 'Cargador de batería para moto: cuál elegir | MotoAlDía',
    desc: 'Qué cargador de batería comprar para la moto: automático, de poca corriente y para tu tipo de batería (plomo, AGM o litio). Y cómo usarlo sin estropearla.',
    intro: 'Qué mirar antes de comprarlo (tipo, amperios, mantenimiento) y cómo cargar sin estropear la batería.',
    lead: '<b>Respuesta corta:</b> elige un <b>cargador automático para baterías de moto</b>, que sirva para el <b>tipo de tu batería</b> (plomo, AGM o litio) y que cargue <b>despacio</b>: Yuasa aconseja una corriente de <b>una décima parte de su capacidad</b>, unos 0,6 A para una batería de 6 Ah. Si la moto pasa semanas parada, que tenga <b>modo de mantenimiento</b>. Uno de coche no vale: puede sobrecalentarla.',
    body: `<section aria-labelledby="s-tab"><h2 id="s-tab">Qué mirar antes de comprarlo</h2>
<div class="tw"><table><thead><tr><th scope="col">Qué mirar</th><th scope="col">Qué buscar</th></tr></thead><tbody>
<tr><td><b>Para qué batería es</b></td><td>Que diga «moto» o baterías pequeñas de 12 V. Los de coche dan demasiada corriente.</td></tr>
<tr><td><b>El tipo de tu batería</b></td><td>Plomo (convencional, AGM o gel) o litio. Si es de litio, un cargador compatible con litio.</td></tr>
<tr><td><b>Los amperios</b></td><td>Cerca de una décima parte de los Ah de tu batería.</td></tr>
<tr><td><b>Automático y con mantenimiento</b></td><td>Que se pare o pase a mantener la carga cuando la batería está llena.</td></tr>
<tr><td><b>Los cables</b></td><td>Pinzas y, mejor, un cable con terminales de anilla para dejarlo atornillado a la batería.</td></tr>
</tbody></table></div>
<p class="n">Resumen de las secciones de abajo, cada una con su fuente.</p></section>
<section aria-labelledby="s-tip"><h2 id="s-tip">Paso 1: mira qué batería lleva tu moto</h2>
<p>Lo pone en la etiqueta de la batería y en la tabla de especificaciones del manual. Busca dos cosas:</p>
<ul><li><b>El tipo.</b> Las de plomo pueden ser convencionales (con tapones para rellenar agua) o selladas: AGM, gel o VRLA. Y luego están las de <b>litio</b> (a veces pone LiFePO4 o LFP).</li>
<li><b>La capacidad, en Ah.</b> Es el número que vas a usar para elegir los amperios del cargador.</li></ul>
<p>El tipo importa mucho. La batería de la Yamaha XMAX 250/300 es sellada (VRLA) y Yamaha avisa de que un cargador convencional la daña.${src('yx300', 'XMAX 250/300, p. 8-28')}</p></section>
<section aria-labelledby="s-amp"><h2 id="s-amp">Paso 2: cuántos amperios</h2>
<p>Yuasa, fabricante de baterías, aconseja cargar <b>despacio, a una décima parte de la capacidad</b> de la batería.${web('yuasafaq', 'Yuasa, preguntas frecuentes')} Kawasaki da la misma regla y avisa: cargar con más corriente de la indicada calienta la batería, puede deformar sus placas y estropearla para siempre.${web('kawbat', 'Kawasaki, circular MC 23-03')}</p>
<div class="tw"><table><thead><tr><th scope="col">Si tu batería es de…</th><th scope="col">Una décima parte es…</th></tr></thead><tbody>
<tr><td>5 Ah</td><td>0,5 A</td></tr>
<tr><td>8 Ah</td><td>0,8 A</td></tr>
<tr><td>10 Ah</td><td>1 A</td></tr>
<tr><td>14 Ah</td><td>1,4 A</td></tr>
</tbody></table></div>
<p>Elige el cargador que más se acerque. Si tiene varios modos, usa el de moto o el de baterías pequeñas. Honda también pide un cargador para motos: uno de coche puede sobrecalentar la batería y dañarla para siempre.${src('hpcx', 'PCX125, p. 141')}</p></section>
<section aria-labelledby="s-li"><h2 id="s-li">¿Y si es de litio?</h2>
<p>Necesita un cargador <b>preparado para litio</b>. Kawasaki es clara: no se carga una batería de litio con un cargador de plomo, porque no tiene el método de carga adecuado y la daña.${web('kawbat', 'Kawasaki, circular MC 23-03')} El propio manual de un cargador de plomo de Yuasa lo dice así: nunca cargues en él baterías de litio.${web('yuasa1a', 'Yuasa, manual del cargador de 1 A')}</p>
<p>Ojo también con las cifras: los 12,4 V para saber si hay que cargarla son de las baterías de plomo, no de las de litio. Con litio, manda el manual de su fabricante.</p></section>
<section aria-labelledby="s-man"><h2 id="s-man">Cargador o mantenedor: ¿cuál necesito?</h2>
<p>Muchos aparatos hacen las dos cosas. Un cargador automático <b>llena la batería y, cuando está llena, pasa solo a mantenerla</b>, como describe Yuasa en el manual de su cargador de 1 A.${web('yuasa1a', 'Yuasa, manual del cargador de 1 A')}</p>
<ul><li><b>Usas la moto a diario</b> y solo quieres recuperar una batería floja de vez en cuando: un cargador automático te basta.</li>
<li><b>La moto pasa semanas parada:</b> busca uno con modo de mantenimiento. Yuasa aconseja conectar un cargador automático cuando la moto va a estar guardada más de 30 días.${web('yuasafaq', 'Yuasa, preguntas frecuentes')}</li>
<li><b>Tu moto lleva alarma o localizador:</b> gastan batería aunque esté apagada. Yuasa lo cuenta entre lo que la descarga más rápido.${web('yuasauk', 'Yuasa, cuidado de la batería')}</li></ul>
<p>Un detalle cómodo: los terminales de anilla. Yuasa los presenta como la forma de dejar el cargador conectado de manera permanente a la batería.${web('yuasa1a', 'Yuasa, manual del cargador de 1 A')}</p></section>
<section aria-labelledby="s-uso"><h2 id="s-uso">Cómo cargar la batería, paso a paso</h2>
<ol><li><b>Quita el contacto.</b></li>
<li><b>Mira si tu manual pide sacarla.</b> Honda, en la PCX125, pide sacarla de la moto para cargarla.${src('hpcx', 'PCX125, p. 141')} Al sacarla, primero el cable negativo; al montarla, primero el positivo.${src('yx300', 'XMAX 250/300, p. 8-28')}</li>
<li><b>Conecta las pinzas o la anilla a la batería y, después, enchufa el cargador.</b> Para desconectar, al revés: primero desenchufa.${web('yuasa1a', 'Yuasa, manual del cargador de 1 A')}</li>
<li><b>En un sitio ventilado,</b> sin chispas ni cigarrillos cerca: la batería desprende hidrógeno, que es explosivo.${src('hpcx', 'PCX125, p. 93')}</li>
<li><b>Sin lluvia ni charcos:</b> el cargador no debe mojarse.${web('yuasa1a', 'Yuasa, manual del cargador de 1 A')}</li></ol>
<p><b>Nunca cargues una batería congelada</b>, lo pide Yuasa.${web('yuasa1a', 'Yuasa, manual del cargador de 1 A')} Y si está hinchada, rajada o pierde líquido, no la cargues: llévala al taller.</p></section>
<section aria-labelledby="s-cua"><h2 id="s-cua">Cuándo enchufarla</h2>
<ul><li><b>Por la tensión.</b> Yuasa pide recargarla por debajo de <b>12,4 V</b>, medida con la moto apagada (baterías de plomo).${web('yuasag', 'Yuasa, mantenimiento de la batería')} Si se queda por debajo mucho tiempo, puede estropearse sin remedio.${web('yuasauk', 'Yuasa, cuidado de la batería')}</li>
<li><b>Por el uso.</b> Si la moto lleva más de dos semanas parada, o el arranque suena flojo y las luces pierden fuerza.${web('yuasag', 'Yuasa, mantenimiento de la batería')}</li>
<li><b>¿No arranca ya?</b> Sigue la guía de <a href="/guias/moto-no-arranca-en-frio/">la moto que no arranca en frío</a>: ahí está qué mirar antes de culpar a la batería.</li>
<li><b>¿La vas a guardar el invierno?</b> Mira cómo <a href="/guias/invernaje-moto/">guardar la moto en invierno</a>.</li></ul>
<p class="n">🎁 ¿Es para regalar? Un mantenedor es uno de los <a href="/guias/regalos-para-moteros/">regalos para moteros</a> que no necesitan talla.</p></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Mantenimiento de algunas de las más matriculadas:</p>
${list(pick(['honda-pcx125', 'yamaha-nmax125', 'kymco-agilitys125', 'yamaha-xmax125', 'honda-sh125i', 'yamaha-mt07']))}
<p class="n">El tipo y la capacidad de la batería de tu moto están en su manual. <a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Qué cargador necesito para la batería de mi moto?', 'Uno automático para baterías de moto, que sirva para el tipo de la tuya (plomo, AGM, gel o litio) y que cargue despacio. Yuasa aconseja una corriente de una décima parte de la capacidad de la batería.'],
      ['¿Cuántos amperios debe tener el cargador de una moto?', 'Más o menos una décima parte de los Ah de la batería, según Yuasa y Kawasaki: 1 A para una de 10 Ah. Más corriente calienta la batería y puede estropearla.'],
      ['¿Puedo cargar la batería de la moto con un cargador de coche?', 'Mejor no. Honda avisa de que un cargador de coche puede sobrecalentar la batería de la moto y dañarla para siempre. Si el tuyo tiene un modo para baterías pequeñas o de moto, usa ese.'],
      ['¿Sirve cualquier cargador para una batería de litio?', 'No. Kawasaki indica que una batería de litio no se carga con un cargador de plomo, porque la daña. Necesitas uno preparado para litio.'],
      ['¿Puedo dejar el cargador conectado todo el invierno?', 'Si es un cargador automático con modo de mantenimiento, está pensado para eso: cuando la batería está llena, pasa solo a mantenerla. Yuasa aconseja conectarlo si la moto va a estar parada más de 30 días. Sigue siempre el manual de tu cargador.'],
      ['¿Hay que sacar la batería de la moto para cargarla?', 'Depende del manual. Honda, en la PCX125, pide sacarla. Si la sacas, primero se suelta el cable negativo y, al montarla, primero va el positivo.'],
    ],
    fuentes: ['hpcx', 'yx300', 'yuasafaq', 'yuasa1a', 'yuasauk', 'yuasag', 'kawbat'],
    cta: cta('Que la batería no te deje tirado — gratis, sin registro', 'Apunta en MotoAlDía cuándo la cargaste o la cambiaste, y lleva al día la ITV, el seguro y el aceite.'),
  });

  // ---------- Guía 15: candado ----------
  // Leído el 22-12-2026: manual Honda PCX125 (p. 14 y 44), Sold Secure (grados Powered Cycle) e instrucciones del candado de disco de Kryptonite.
  // Sin marcas, modelos ni precios de candados a propósito: los botones son búsquedas, no recomendaciones. Sin cifras de robos.
  const canBtns = amzBtn('candado disco moto cable recordatorio', 'Buscar candado de disco en Amazon', true, 'candado') + amzBtn('cadena antirrobo moto candado', 'Buscar cadena antirrobo en Amazon', true, 'candado') + amzBtn('candado en U moto', 'Buscar candado en U en Amazon', true, 'candado');
  const affCan = canBtns ? `<p class="n"><b>Enlaces de afiliado:</b> los botones abren una búsqueda en Amazon, no un modelo concreto. Si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>
<p class="aff">${canBtns}</p>` : '';
  const candado = guia({
    slug: 'candado-moto', published: '2026-12-22', modified: '2026-12-22', aff: affCan, checked: '22 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en el manual de Honda, en la web de Sold Secure y en las instrucciones de Kryptonite el 22 de diciembre de 2026. Los consejos de «cuál para cada sitio» son nuestros a partir de esas fuentes, no una norma. Si tu seguro te pide un candado concreto, manda tu póliza.',
    h1: 'Candado para moto: cuál elegir (de disco, cadena o en U)',
    title: 'Candado para moto: disco, cadena o U, cuál elegir | MotoAlDía',
    desc: 'Qué candado comprar para la moto según dónde aparcas: de disco para paradas cortas, cadena o U a un punto fijo en la calle. Cómo atarla y qué es Sold Secure.',
    intro: 'De disco, cadena o en U: cuál encaja en tu moto y en el sitio donde la dejas, y cómo atarla bien.',
    lead: '<b>Respuesta corta:</b> depende de dónde la dejes. Para <b>paradas cortas</b>, un <b>candado de disco</b> con cable de aviso. Si pasa <b>horas o la noche en la calle</b>, una <b>cadena o un candado en U</b> que la ate <b>por el chasis a algo fijo</b>, y además el de disco. Bloquear solo el manillar se queda corto: Honda aconseja usar también algún antirrobo.',
    body: `<section aria-labelledby="s-tab"><h2 id="s-tab">Los tres tipos, de un vistazo</h2>
<div class="tw"><table><thead><tr><th scope="col">Tipo</th><th scope="col">Para qué sirve</th><th scope="col">Ojo con</th></tr></thead><tbody>
<tr><td><b>De disco</b></td><td>Bloquea la rueda. Pequeño, cabe bajo el asiento. Bueno para paradas cortas.</td><td>No ata la moto a nada: se puede levantar. Y hay que acordarse de quitarlo.</td></tr>
<tr><td><b>Cadena con candado</b></td><td>Ata la moto a una farola, un anclaje o un aparcamiento de motos. La más flexible para buscar punto fijo.</td><td>Pesa y abulta. Llévala tensa, sin dejar mucha cadena suelta.</td></tr>
<tr><td><b>En U</b></td><td>Rígido y difícil de cortar. Rodea la rueda o la ata a un punto fijo cercano.</td><td>Hace falta que el punto fijo quede muy cerca de la moto.</td></tr>
</tbody></table></div>
<p class="n">Lo que mejor funciona es <b>combinar dos</b>: el de disco y una cadena o U. Lo explicamos abajo.</p></section>
<section aria-labelledby="s-sit"><h2 id="s-sit">Cuál según dónde aparcas</h2>
<ul><li><b>Parada corta</b> (la panadería, recoger a alguien): candado de disco y manillar bloqueado. Honda pide bloquear siempre el manillar y el contacto, y llevarte la llave.${src('hpcx', 'PCX125, p. 14')}</li>
<li><b>Horas en la calle</b> (el trabajo, la facultad): cadena o U a un punto fijo y, además, el de disco.</li>
<li><b>La noche en la calle:</b> lo mismo, y con el nivel de seguridad más alto que puedas. Kryptonite, fabricante de candados, aconseja usar <b>disco y cadena o U a la vez</b> en zonas con muchos robos o cuando la moto pasa mucho tiempo aparcada.${web('krydisc', 'Kryptonite, instrucciones del candado de disco')}</li>
<li><b>Garaje comunitario o trastero:</b> también ahí, según Kryptonite, si va a pasar mucho tiempo parada.${web('krydisc', 'Kryptonite, instrucciones del candado de disco')} Si te dejan, un anclaje atornillado al suelo o a la pared te da el punto fijo. ¿La guardas todo el invierno? Mira cómo <a href="/guias/invernaje-moto/">guardar la moto en invierno</a>.</li></ul>
<p>El manual de la Honda PCX125, un scooter muy de ciudad, recomienda junto al bloqueo de la dirección un candado en U para la rueda o algo parecido.${src('hpcx', 'PCX125, p. 44')}</p></section>
<section aria-labelledby="s-atar"><h2 id="s-atar">Cómo atarla bien</h2>
<p>Estos consejos son de las instrucciones de Kryptonite:${web('krydisc', 'Kryptonite, instrucciones del candado de disco')}</p>
<ol><li><b>A algo que no se pueda cortar</b> ni por encima de lo cual se pueda levantar la moto. Una señal baja o un árbol joven no valen.</li>
<li><b>Por el chasis</b>, no solo por la rueda: la cadena o la U tienen que abrazar a la vez el punto fijo y el chasis.</li>
<li><b>Con poco hueco</b> dentro de la cadena o de la U: cuanto menos espacio, más difícil meter herramientas.</li>
<li><b>El candado, lejos del suelo</b> y con la cerradura mirando hacia abajo.</li></ol></section>
<section aria-labelledby="s-disco"><h2 id="s-disco">El candado de disco: el error de siempre</h2>
<p>Arrancar con él puesto. Kryptonite lo avisa en sus instrucciones: <b>quítalo siempre antes de mover la moto</b>, y comprueba que ha quedado bien cerrado antes de irte.${web('krydisc', 'Kryptonite, instrucciones del candado de disco')}</p>
<ul><li><b>Usa un cable de aviso:</b> un cable de color que va del candado al manillar. Si lo ves, el candado sigue puesto.</li>
<li><b>Comprueba que entra en tu disco</b> antes de comprarlo: el perno tiene que pasar por los agujeros del disco de tu moto.</li>
<li><b>Mejor en la rueda delantera,</b> donde lo ves al subirte.</li></ul></section>
<section aria-labelledby="s-ss"><h2 id="s-ss">Qué significa «Sold Secure» en la caja</h2>
<p>Sold Secure es un laboratorio británico que ataca candados con herramientas durante un tiempo fijo y les da un grado. Para motos y bicis eléctricas tiene dos:${web('ssmoto', 'Sold Secure, grados Powered Cycle')}</p>
<ul><li><b>Powered Cycle Gold:</b> mucha resistencia frente a un ladrón decidido, en casa o fuera.</li>
<li><b>Powered Cycle Diamond:</b> su grado más alto. Lo prueban también con radial y herramientas eléctricas, pensado para zonas de mucho riesgo.</li></ul>
<p>Sold Secure aconseja un grado más alto cuanto más vale la moto, y preguntar al seguro por si pide uno concreto.${web('ssmoto', 'Sold Secure, grados Powered Cycle')} Ojo: un candado «Pedal Cycle» (de bici) no es lo mismo. Su grado más alto, el Pedal Cycle Diamond, equivale al Gold de motos.</p></section>
<section aria-labelledby="s-seg"><h2 id="s-seg">¿Y si me la roban? El seguro</h2>
<p>El seguro obligatorio cubre los daños que causes a otros, no el robo.${web('lrc', 'Ley del seguro de vehículos, artículo 2')} El robo solo está cubierto si tu póliza lo incluye: míralo en tus condiciones. Y si tu seguro pide un candado concreto, cumple lo que diga.</p>
<p class="n">🎁 ¿Es para regalar? El candado está entre los <a href="/guias/regalos-para-moteros/">regalos para moteros</a> que no necesitan talla. ¿Acabas de comprar una moto usada? Repasa la <a href="/guias/moto-segunda-mano/">guía de segunda mano</a>.</p></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Mantenimiento de algunas de las que más se aparcan en la calle:</p>
${list(pick(['honda-pcx125', 'honda-sh125i', 'yamaha-nmax125', 'kymco-agilitys125', 'yamaha-xmax125', 'honda-forza125']))}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Qué candado es mejor para la moto?', 'Depende de dónde la dejes. Para paradas cortas, uno de disco. Si pasa horas o la noche en la calle, una cadena o un candado en U que la ate por el chasis a un punto fijo, y además el de disco.'],
      ['¿Basta con bloquear el manillar?', 'No es lo ideal. Honda pide bloquear siempre el manillar y el contacto, y aconseja usar también algún sistema antirrobo, como un candado en U para la rueda.'],
      ['¿Cadena o candado en U?', 'La cadena es más flexible para llegar a un punto fijo; la U es rígida y compacta, pero necesita el punto fijo muy cerca. Las dos sirven si atan el chasis a algo que no se pueda cortar.'],
      ['¿Qué pasa si arranco con el candado de disco puesto?', 'Es el error más típico. Kryptonite avisa de que hay que quitarlo siempre antes de mover la moto. Un cable de aviso del candado al manillar ayuda a no olvidarlo.'],
      ['¿Qué significa Sold Secure Gold o Diamond?', 'Son los dos grados que da el laboratorio británico Sold Secure a los candados de moto. Diamond es el más alto y se prueba también con radial. Cuanto más vale la moto, más alto conviene.'],
      ['¿El seguro de moto cubre el robo?', 'El obligatorio no: cubre los daños que causes a otros. El robo solo está cubierto si tu póliza lo incluye.'],
    ],
    fuentes: ['hpcx', 'krydisc', 'ssmoto', 'lrc'],
    cta: cta('Tu moto, al día y bien atada — gratis, sin registro', 'Apunta en MotoAlDía la ITV, el seguro y el mantenimiento, y la app te avisa antes de que toque.'),
  });

  // ---------- Guía 16: guantes de invierno ----------
  // Leído el 22-12-2026: Real Decreto 518/2026 (art. 118.1.b y disposición transitoria segunda), DGT «Viaja seguro en moto» y OCU (cifras de la norma EN 13594).
  // Sin marcas, modelos ni precios de guantes a propósito: los botones son búsquedas, no recomendaciones.
  const guaBtns = amzBtn('guantes moto invierno EN 13594', 'Buscar guantes de invierno en Amazon', true, 'guantes') + amzBtn('guantes moto invierno impermeables EN 13594 nivel 2', 'Buscar guantes de nivel 2 en Amazon', true, 'guantes');
  const affGua = guaBtns ? `<p class="n"><b>Enlaces de afiliado:</b> los botones abren una búsqueda en Amazon, no un modelo concreto. Antes de comprar, mira en la ficha que pongan EN 13594 y su tabla de tallas. Si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>
<p class="aff">${guaBtns}</p>` : '';
  const guantes = guia({
    slug: 'guantes-moto-invierno', published: '2026-12-22', modified: '2026-12-24', aff: affGua, checked: '22 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en el BOE, la DGT y la OCU el 22 de diciembre de 2026. Las cifras de la norma EN 13594 son las que publica la OCU. Si sale la orden del Ministerio del Interior con los requisitos de los guantes, manda ella.',
    h1: 'Guantes de moto de invierno: cómo elegirlos (etiqueta EN 13594)',
    title: 'Guantes de moto de invierno: cómo elegirlos | MotoAlDía',
    desc: 'Cómo elegir guantes de moto de invierno: etiqueta EN 13594, nivel 1 o 2, nudillos, un forro que deje mover los dedos y la talla. Y cuándo son obligatorios.',
    intro: 'Qué etiqueta mirar (EN 13594, nivel 1 o 2), cómo acertar la talla y cómo abrigar sin perder tacto.',
    lead: '<b>Respuesta corta:</b> busca por dentro la etiqueta <b>EN 13594</b>, mejor de <b>nivel 2</b> (puño más largo y protección de nudillos), con <b>forro térmico que te deje mover los dedos</b> y de tu talla, medida por debajo de los nudillos. Desde el 1 de octubre de 2026, los guantes de protección son <b>obligatorios en vías interurbanas</b>.',
    body: `<section aria-labelledby="s-tab"><h2 id="s-tab">Qué mirar antes de comprarlos</h2>
<div class="tw"><table><thead><tr><th scope="col">Qué mirar</th><th scope="col">Qué buscar</th></tr></thead><tbody>
<tr><td><b>La etiqueta</b></td><td>EN 13594 en la etiqueta de dentro, con su nivel: 1 o 2.</td></tr>
<tr><td><b>Los nudillos</b></td><td>Protección de nudillos: en el nivel 2 siempre; en el 1, si pone «1KP».</td></tr>
<tr><td><b>El puño</b></td><td>Largo, que entre por encima o por debajo de la manga sin dejar la muñeca al aire.</td></tr>
<tr><td><b>El forro</b></td><td>Térmico, pero que puedas mover los dedos y notar las manetas.</td></tr>
<tr><td><b>La talla</b></td><td>Ni holgados ni justos. Mide la mano y mira la tabla de la marca.</td></tr>
</tbody></table></div>
<p class="n">Resumen de las secciones de abajo, cada una con su fuente.</p></section>
<section aria-labelledby="s-niv"><h2 id="s-niv">Nivel 1 o nivel 2: qué cambia</h2>
<p>La norma EN 13594 tiene dos niveles. Según la OCU, el 2 pide bastante más:${web('ocug', 'OCU, cómo elegir guantes de moto')}</p>
<div class="tw"><table><thead><tr><th scope="col">Qué pide</th><th scope="col">Nivel 1</th><th scope="col">Nivel 2</th></tr></thead><tbody>
<tr><td><b>Puño desde la muñeca</b></td><td>15 mm como mínimo</td><td>50 mm como mínimo</td></tr>
<tr><td><b>Roce contra el asfalto antes de agujerearse</b></td><td>3 segundos</td><td>6 segundos</td></tr>
<tr><td><b>Fuerza para que se salga de la mano</b></td><td>27 N</td><td>52 N</td></tr>
<tr><td><b>Protección de nudillos</b></td><td>Opcional (si la lleva, pone «1KP»)</td><td>Obligatoria</td></tr>
</tbody></table></div>
<p>Para invierno encaja bien el nivel 2: el puño largo tapa la muñeca, que es por donde entra el frío. Si no aparece la norma en la etiqueta, no cuentes con que protejan en una caída.</p></section>
<section aria-labelledby="s-cal"><h2 id="s-cal">Calor sin perder tacto</h2>
<p>El cuerpo se enfría primero por <b>manos y pies</b>, así que la DGT aconseja invertir en buenos guantes y botas, mejor de cuero. Y los guantes tienen que ser <b>flexibles</b> para agarrar bien los mandos.${web('dgtmoto', 'DGT, viaja seguro en moto')}</p>
<ul><li><b>Más gordo no es mejor.</b> Los de invierno llevan forro térmico y materiales aislantes, pero son más gruesos y quitan destreza.${web('ocug', 'OCU, cómo elegir guantes de moto')}</li>
<li><b>Pruébalos con gesto de moto:</b> cierra la mano como en el puño del acelerador, aprieta una maneta y busca el botón del intermitente. Si te cuesta, son demasiado gruesos o de otra talla.</li>
<li><b>¿Lluvia?</b> Si vas a diario al trabajo, mira que la ficha diga que son impermeables: un guante empapado deja de abrigar. Para el resto del cuerpo, mira la <a href="/guias/ropa-lluvia-moto/">ropa de lluvia para moto</a>.</li>
<li><b>Calefactables:</b> los hay que se calientan con pilas.${web('ocug', 'OCU, cómo elegir guantes de moto')} Siguen teniendo que llevar la etiqueta EN 13594.</li></ul>
<p>Para el resto del cuerpo, mira la guía de <a href="/guias/moto-frio-hielo/">conducir la moto con frío o hielo</a>.</p></section>
<section aria-labelledby="s-tal"><h2 id="s-tal">Cómo acertar la talla</h2>
<ol><li><b>Mide el contorno de la mano</b> por debajo de los nudillos, sin contar el pulgar.</li>
<li><b>Busca la tabla de la marca:</b> cada una usa números o letras (S, M, L) a su manera. Como orientación, la OCU da de 20 a 22 cm para una talla 8 o M, y de 22 a 24 cm para una 9 o L.${web('ocug', 'OCU, cómo elegir guantes de moto')}</li>
<li><b>Que no queden ni muy holgados ni muy justos,</b> y que las costuras no molesten.${web('ocug', 'OCU, cómo elegir guantes de moto')} En invierno, un guante justo aprieta y abriga menos.</li></ol>
<p class="n">🎁 ¿Son para regalar? Mira la talla en unos guantes que ya use: más ideas en los <a href="/guias/regalos-para-moteros/">regalos para moteros</a>.</p></section>
<section aria-labelledby="s-obl"><h2 id="s-obl">¿Son obligatorios?</h2>
<p>Sí, en <b>vías interurbanas</b>, desde el 1 de octubre de 2026, para quien conduce y para el pasajero de moto o ciclomotor. El Reglamento General de Circulación dice «guantes de protección» y deja que el Ministerio del Interior fije sus requisitos técnicos por orden. Hasta entonces, valen guantes de protección como los que se usan ahora.${web('rd518', 'Real Decreto 518/2026, artículo 118 y disposición transitoria segunda')}</p>
<p>En ciudad no los exige ese artículo, pero el frío y el asfalto son los mismos. Qué más es obligatorio llevar, en la <a href="/guias/equipacion-obligatoria-moto/">equipación obligatoria para ir en moto</a>.</p></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Mantenimiento de algunas de las que más se usan para ir a trabajar:</p>
${list(pick(['honda-pcx125', 'honda-sh125i', 'yamaha-nmax125', 'kymco-agilitys125', 'yamaha-xmax125', 'honda-forza125']))}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Qué guantes de moto son buenos para el invierno?', 'Unos con la etiqueta EN 13594, mejor de nivel 2, con forro térmico que te deje mover los dedos y de tu talla. La DGT recuerda que las manos son de lo primero que se enfría.'],
      ['¿Qué significa EN 13594 en unos guantes?', 'Es la norma europea de guantes de protección para moteros. Tiene nivel 1 y nivel 2; el 2 lleva el puño más largo, resiste más el roce y siempre protege los nudillos.'],
      ['¿Qué significa 1KP en la etiqueta?', 'Que el guante es de nivel 1 y, además, lleva protección de nudillos, que en ese nivel es opcional.'],
      ['¿Son obligatorios los guantes en moto?', 'Sí, en vías interurbanas desde el 1 de octubre de 2026, para el conductor y el pasajero. Interior fijará por orden sus requisitos técnicos; hasta entonces, valen los guantes de protección que se usan ahora.'],
      ['¿Cómo sé mi talla de guantes de moto?', 'Mide el contorno de la mano por debajo de los nudillos y míralo en la tabla de la marca. Como orientación, de 20 a 22 cm suele ser una 8 o M.'],
      ['¿Los guantes más gruesos abrigan más?', 'Abrigan, pero quitan destreza. Si no puedes accionar bien las manetas y los botones, no son los tuyos: busca un forro térmico más fino o una talla que no apriete.'],
    ],
    fuentes: ['rd518', 'dgtmoto', 'ocug'],
    cta: cta('Que el frío no te pare — gratis, sin registro', 'Apunta en MotoAlDía la ITV, el seguro y el mantenimiento, y la app te avisa antes de que toque.'),
  });


  // ---------- Guía 17: ropa de lluvia ----------
  // Leído el 22-12-2026: RACE (traje de agua y chaqueta protectora, adherencia, pintura), DGT «Viaja seguro en moto» (colores, reflectante, guantes),
  // Fristads (clases de la EN 343 / EN ISO 24232), Eurofins (EN 17092) y Real Decreto 518/2026 (guantes). Sin marcas, modelos ni precios.
  const lluBtns = amzBtn('traje de agua moto impermeable reflectante', 'Buscar traje de agua en Amazon', true, 'lluvia') + amzBtn('cubrebotas impermeable moto', 'Buscar cubrebotas en Amazon', true, 'lluvia') + amzBtn('guantes moto impermeables EN 13594', 'Buscar guantes impermeables en Amazon', true, 'lluvia');
  const affLlu = lluBtns ? `<p class="n"><b>Enlaces de afiliado:</b> los botones abren una búsqueda en Amazon, no un modelo concreto. Antes de comprar, mira en la ficha la tabla de tallas y si indica la norma de lluvia. Si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>
<p class="aff">${lluBtns}</p>` : '';
  const lluvia = guia({
    slug: 'ropa-lluvia-moto', published: '2026-12-22', modified: '2026-12-22', checked: '22 de diciembre de 2026',
    fuentesNota: 'Datos comprobados en el RACE, la DGT, el BOE y las webs de Fristads y Eurofins el 22 de diciembre de 2026. Las clases de la norma de lluvia son las que publica Fristads. Si la norma cambia, manda la norma.',
    h1: 'Ropa de lluvia para moto: qué ponerte para no calarte',
    title: 'Ropa de lluvia para moto: traje de agua o impermeable | MotoAlDía',
    desc: 'Qué ropa de lluvia llevar en moto: traje de agua encima o ropa impermeable, qué significan las clases EN 343, guantes, pies y que te vean.',
    intro: 'Traje de agua o ropa con membrana, qué etiqueta mirar, manos, pies y que te vean.',
    lead: '<b>Respuesta corta:</b> un <b>traje de agua para moto encima de tu chaqueta y pantalón de moto</b>, o ropa de moto que ya sea impermeable. Súmale <b>guantes que no calen</b>, algo para los pies y <b>colores claros o reflectantes</b>. Ojo: el traje de agua te mantiene seco, pero no te protege en una caída; eso lo hace la ropa de moto con etiqueta <b>EN 17092</b>.',
    body: `<section aria-labelledby="s-tab"><h2 id="s-tab">Qué mirar antes de comprarla</h2>
${affLlu}
<div class="tw"><table><thead><tr><th scope="col">Qué mirar</th><th scope="col">Qué buscar</th></tr></thead><tbody>
<tr><td><b>El tipo</b></td><td>Traje de agua que va encima, o chaqueta y pantalón de moto impermeables.</td></tr>
<tr><td><b>La etiqueta</b></td><td>Si la lleva, EN 343 o EN ISO 24232 con dos números del 1 al 4.</td></tr>
<tr><td><b>La talla</b></td><td>Que te quepa encima de la chaqueta con protecciones sin tirar.</td></tr>
<tr><td><b>Que te vean</b></td><td>Colores claros o tiras reflectantes.</td></tr>
<tr><td><b>Los cierres</b></td><td>Cuello, puños y tobillos que se ajusten para que no entre agua.</td></tr>
</tbody></table></div>
<p class="n">Resumen de las secciones de abajo, cada una con su fuente cuando da un dato.</p></section>
<section aria-labelledby="s-tip"><h2 id="s-tip">Traje de agua o ropa impermeable</h2>
<p>El RACE pide, para ir en moto con mal tiempo, <b>una chaqueta protectora y además un traje de agua impermeable</b> para la moto.${web('racell', 'RACE, conducir una moto con lluvia')} Hay dos caminos:</p>
<ul><li><b>Traje de agua encima.</b> Es una capa fina que te pones sobre tu equipo de siempre cuando llueve y que luego guardas. Si vas al trabajo en scooter, cabe en el hueco del asiento o en el baúl.</li>
<li><b>Chaqueta y pantalón de moto impermeables.</b> No tienes que parar a ponerte nada, pero te sirven solo si son tu ropa de moto de cada día.</li></ul>
<p>Dos piezas (chaqueta y pantalón) se ponen y quitan más fácil; una sola pieza deja menos huecos por la cintura. En los dos casos, pruébatelo sentado en la moto: con los brazos estirados hacia el manillar, no debe tirar ni dejar las muñecas al aire.</p></section>
<section aria-labelledby="s-eti"><h2 id="s-eti">Qué significa la etiqueta de lluvia</h2>
<p>La ropa contra la lluvia puede llevar la norma <b>EN 343</b>, que en 2025 pasó a llamarse <b>EN ISO 24232</b> con el mismo contenido y las mismas clases.${web('fris343', 'Fristads, la norma EN 343 / EN ISO 24232')}</p>
<div class="tw"><table><thead><tr><th scope="col">Número</th><th scope="col">Qué mide</th><th scope="col">Cómo leerlo</th></tr></thead><tbody>
<tr><td><b>El primero</b></td><td>Lo que aguanta sin que pase el agua</td><td>Del 1 al 4: el 4 es el más impermeable</td></tr>
<tr><td><b>El segundo</b></td><td>Lo que deja salir el sudor (transpirabilidad)</td><td>Del 1 al 4: el 4 es el que mejor transpira</td></tr>
</tbody></table></div>
<p>Si una prenda no lleva esta norma, solo tienes la palabra del fabricante de que es impermeable. Si la lleva, te ayuda a comparar. Para trayectos largos, un buen segundo número evita acabar mojado por dentro de sudor.</p>
<p>La protección en una caída es otra norma: la <b>EN 17092</b> de la ropa de moto, con clases como AAA, AA, A o B.${web('eurof', 'Eurofins, normas europeas de la ropa de moto')} Un traje de agua no la sustituye: va encima.</p></section>
<section aria-labelledby="s-man"><h2 id="s-man">Manos y pies</h2>
<ul><li><b>Guantes.</b> La DGT recuerda que los guantes protegen del frío, del calor y de la lluvia.${web('dgtmoto', 'DGT, viaja seguro en moto')} Desde el 1 de octubre de 2026 son obligatorios en vías interurbanas.${web('rd518', 'Real Decreto 518/2026, artículo 118')} Un guante empapado deja de abrigar: busca que la ficha diga impermeable y que lleve la etiqueta EN 13594. Lo tienes todo en la guía de <a href="/guias/guantes-moto-invierno/">guantes de moto de invierno</a>.</li>
<li><b>Pies.</b> Unas botas que no calen o unos cubrebotas impermeables encima de tu calzado. Que no se suelten y no se enganchen en las estriberas ni en los pedales.</li>
<li><b>Por dónde entra el agua.</b> Los puños del guante, por encima o por debajo de la manga, siempre igual en los dos brazos; el pantalón, por encima de la bota.</li></ul></section>
<section aria-labelledby="s-ver"><h2 id="s-ver">Que te vean con lluvia</h2>
<p>La DGT aconseja colores claros o reflectantes en chaqueta y pantalón, y recuerda que <b>el chaleco reflectante hace que te vean mejor</b>.${web('dgtmoto', 'DGT, viaja seguro en moto')} Con lluvia se ve peor: si tu traje de agua es oscuro, un chaleco reflectante encima soluciona el problema.</p></section>
<section aria-labelledby="s-con"><h2 id="s-con">Además de la ropa</h2>
<ul><li><b>El suelo agarra menos.</b> Según el RACE, con lluvia la adherencia se queda en la mitad que en seco. Más distancia de seguridad, nada de frenadas bruscas y sin inclinar de más.${web('racell', 'RACE, conducir una moto con lluvia')}</li>
<li><b>Ojo con la pintura.</b> Los pasos de cebra y otras marcas pintadas pueden resbalar mucho mojados.${web('racell', 'RACE, conducir una moto con lluvia')}</li>
<li><b>Después de rodar con lluvia,</b> engrasa la cadena: lo piden manuales como los de Yamaha y Kawasaki. Cómo, en la guía de <a href="/guias/engrasar-cadena-moto/">engrasar la cadena</a>.</li>
<li><b>Neumáticos.</b> Con agua, el dibujo y la presión importan más. Mira la guía de la <a href="/guias/presion-neumaticos-moto/">presión de los neumáticos</a>.</li></ul>
<p class="n">Si además hace frío, mira cómo <a href="/guias/moto-frio-hielo/">conducir la moto con frío o hielo</a>.</p></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Mantenimiento de algunas de las que más se usan para ir a trabajar:</p>
${list(pick(['honda-pcx125', 'honda-sh125i', 'yamaha-nmax125', 'kymco-agilitys125', 'yamaha-xmax125', 'honda-forza125']))}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Qué ropa llevar en moto cuando llueve?', 'Un traje de agua para moto encima de tu chaqueta y pantalón de moto, o ropa de moto impermeable, más guantes que no calen, algo para los pies y colores claros o reflectantes.'],
      ['¿El traje de agua protege en una caída?', 'No. Te mantiene seco, pero la protección en caída la da la ropa de moto con la etiqueta EN 17092. El traje de agua va encima, no en su lugar.'],
      ['¿Qué significa EN 343 en una prenda de lluvia?', 'Es la norma europea de ropa contra la lluvia, que ahora se llama EN ISO 24232. Lleva dos números del 1 al 4: el primero, lo impermeable que es; el segundo, lo que transpira. Cuanto más alto, mejor.'],
      ['¿Traje de agua de una pieza o de dos?', 'El de dos piezas se pone y se quita más fácil y la chaqueta sirve sola. El de una pieza deja menos huecos por la cintura. Sea cual sea, pruébatelo sentado en la moto y encima de tu equipo.'],
      ['¿Qué talla de traje de agua necesito?', 'La que te quepa encima de la chaqueta y el pantalón con protecciones sin tirar al estirar los brazos hacia el manillar. Mira la tabla de tallas de la marca.'],
      ['¿Hay que hacer algo en la moto después de rodar con lluvia?', 'Si tiene cadena, engrásala: lo piden manuales como los de Yamaha y Kawasaki, aunque no hayan pasado los kilómetros. Sécala antes.'],
    ],
    fuentes: ['racell', 'dgtmoto', 'fris343', 'eurof', 'rd518'],
    cta: cta('Que la lluvia no te pille sin la moto al día — gratis, sin registro', 'Apunta en MotoAlDía la ITV, el seguro y el mantenimiento, y la app te avisa antes de que toque.'),
  });


  // ---------- Guía 18: equipación obligatoria ----------
  // Leído el 24-12-2026: Real Decreto 518/2026 (BOE 26-6-2026), artículos 118 y 12 y disposiciones transitorias primera y segunda;
  // DGT «Viaja seguro en moto» (recomendaciones) y catálogo de airbags; OCU (EN 13594) y Eurofins (EN 17092). Sin marcas, modelos, precios ni multas.
  const eqBtns = amzBtn('guantes moto homologados EN 13594', 'Buscar guantes EN 13594 en Amazon', true, 'equipo') + amzBtn('botas moto homologadas tobillo', 'Buscar botas de moto en Amazon', true, 'equipo') + amzBtn('chaleco reflectante moto', 'Buscar chaleco reflectante en Amazon', true, 'equipo');
  const affEq = eqBtns ? `<p class="n"><b>Enlaces de afiliado:</b> los botones abren una búsqueda en Amazon, no un modelo concreto. Antes de comprar, mira en la ficha la norma (EN 13594 en guantes) y la tabla de tallas. Si compras, MotoAlDía puede llevarse una comisión sin coste para ti. En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.</p>
<p class="aff">${eqBtns}</p>` : '';
  const equipo = guia({
    slug: 'equipacion-obligatoria-moto', published: '2026-12-24', modified: '2026-12-24', aff: affEq, checked: '24 de diciembre de 2026',
    fuentesNota: 'Normas comprobadas en el BOE y recomendaciones en la DGT, la OCU y Eurofins el 24 de diciembre de 2026. Si sale la orden del Ministerio del Interior con los requisitos de los guantes, manda ella.',
    h1: 'Equipación obligatoria para ir en moto en 2026 (y la recomendada)',
    title: 'Equipación obligatoria en moto 2026: qué llevar | MotoAlDía',
    desc: 'Qué es obligatorio llevar en moto desde octubre de 2026: casco homologado, guantes en vías interurbanas y calzado cerrado. Y lo que recomienda la DGT.',
    intro: 'Casco, guantes y calzado: qué pide la ley desde octubre de 2026 y qué conviene llevar además.',
    lead: '<b>Respuesta corta:</b> desde el 1 de octubre de 2026, en moto o ciclomotor es obligatorio llevar <b>casco homologado</b> y <b>calzado cerrado que cubra todo el pie</b> en todas las vías, y <b>guantes de protección en vías interurbanas</b>. Vale para quien conduce y para el pasajero. La chaqueta, el pantalón de moto o el airbag no son obligatorios, pero la DGT los recomienda.',
    body: `<section aria-labelledby="s-tab"><h2 id="s-tab">Lo obligatorio, de un vistazo</h2>
${affEq}
<div class="tw"><table><thead><tr><th scope="col">Qué</th><th scope="col">Dónde</th><th scope="col">Cómo tiene que ser</th></tr></thead><tbody>
<tr><td><b>Casco</b></td><td>En todas las vías</td><td>Homologado según el Reglamento R22 de Naciones Unidas</td></tr>
<tr><td><b>Calzado</b></td><td>En todas las vías</td><td>Cerrado y que cubra todo el pie</td></tr>
<tr><td><b>Guantes</b></td><td>En vías interurbanas</td><td>Guantes de protección</td></tr>
<tr><td><b>Chaleco o prenda reflectante</b></td><td>Al bajarte en la calzada o el arcén de una vía interurbana</td><td>De alta visibilidad</td></tr>
</tbody></table></div>
<p class="n">Según el artículo 118 del Reglamento General de Circulación, en su redacción desde el 1 de octubre de 2026.${web('rd518', 'Real Decreto 518/2026, artículo 118')}</p></section>
<section aria-labelledby="s-cas"><h2 id="s-cas">El casco</h2>
<p>Obligatorio en <b>todo tipo de vías</b>, también en ciudad y en trayectos cortos, para quien conduce y para el pasajero. Tiene que estar <b>homologado según el Reglamento R22</b> de Naciones Unidas: lo sabes por la etiqueta con una «E» y un número.${web('rd518', 'Real Decreto 518/2026, artículo 118')}</p>
<p>Si vas en <b>ciclomotor</b>, el decreto da un año desde el 1 de octubre de 2026 para seguir usando cascos certificados en lugar de homologados.${web('rd518', 'Real Decreto 518/2026, disposición transitoria primera')}</p>
<p>La DGT aconseja probárselo antes de comprarlo y no pintarlo ni ponerle adhesivos.${web('dgtmoto', 'DGT, viaja seguro en moto')}</p></section>
<section aria-labelledby="s-gua"><h2 id="s-gua">Los guantes</h2>
<p>Obligatorios en <b>vías interurbanas</b> (carreteras y autovías fuera de la ciudad). El reglamento dice «guantes de protección» y deja que el Ministerio del Interior fije sus requisitos técnicos por orden. Hasta entonces, valen guantes de protección como los que se usan ahora.${web('rd518', 'Real Decreto 518/2026, artículo 118 y disposición transitoria segunda')}</p>
<p>Para acertar, busca en la etiqueta la norma <b>EN 13594</b>, de nivel 1 o 2.${web('ocug', 'OCU, cómo elegir guantes de moto')} Lo tienes explicado en la guía de <a href="/guias/guantes-moto-invierno/">guantes de moto de invierno</a>.</p></section>
<section aria-labelledby="s-cal"><h2 id="s-cal">El calzado</h2>
<p>En <b>todas las vías</b>, calzado <b>cerrado que cubra todo el pie</b>.${web('rd518', 'Real Decreto 518/2026, artículo 118')} Las chanclas y las sandalias quedan fuera, también para ir al trabajo en scooter.</p>
<p>La ley no pide botas de moto, pero la DGT recomienda botas que cubran el pie y el tobillo, mejor de cuero.${web('dgtmoto', 'DGT, viaja seguro en moto')}</p></section>
<section aria-labelledby="s-cha"><h2 id="s-cha">El chaleco reflectante</h2>
<p>Quien conduce una moto tiene que ponerse una prenda reflectante <b>cuando se baja y ocupa la calzada o el arcén de una vía interurbana</b>, por ejemplo por una avería. Si conduces por trabajo, en todo tipo de vías.${web('rd518', 'Real Decreto 518/2026, artículo 118')}</p>
<p>Mientras circulas no es obligatorio, pero la DGT recuerda que el chaleco reflectante hace que te vean mejor.${web('dgtmoto', 'DGT, viaja seguro en moto')} Doblado, cabe bajo el asiento.</p></section>
<section aria-labelledby="s-rec"><h2 id="s-rec">Lo recomendado</h2>
<ul><li><b>Chaqueta y pantalón</b> de manga y pernera larga. La DGT aconseja colores claros o reflectantes.${web('dgtmoto', 'DGT, viaja seguro en moto')} La ropa de moto que protege en una caída lleva la norma <b>EN 17092</b>, con clases como AAA, AA, A o B.${web('eurof', 'Eurofins, normas europeas de la ropa de moto')}</li>
<li><b>Airbag.</b> No es obligatorio para circular. La DGT apoya una guía con un catálogo de modelos que cumplen los requisitos legales.${web('dgtair', 'DGT, airbag para motoristas')} Si vas a sacarte el A, en el curso sí lo es: lo explicamos en <a href="/guias/carne-a2-que-moto/">qué moto puedo llevar con cada carné</a>.</li>
<li><b>Si llueve,</b> un traje de agua encima. Mira la <a href="/guias/ropa-lluvia-moto/">ropa de lluvia para moto</a>.</li></ul></section>
<section aria-labelledby="s-pas"><h2 id="s-pas">Si llevas pasajero</h2>
<p>Lo obligatorio vale igual para el pasajero: casco, calzado y, en vías interurbanas, guantes.${web('rd518', 'Real Decreto 518/2026, artículo 118')} Tiene que ir en el asiento de detrás y ser mayor de doce años, o mayor de siete si conduce su padre, su madre, su tutor o una persona mayor de edad autorizada por ellos.${web('rd518', 'Real Decreto 518/2026, artículo 12')}</p></section>
<section aria-labelledby="s-fichas"><h2 id="s-fichas">Fichas de motos</h2>
<p>Mantenimiento de algunas de las primeras motos más habituales:</p>
${list(pick(['honda-pcx125', 'yamaha-nmax125', 'kymco-agilitys125', 'yamaha-mt07', 'kawasaki-z650', 'honda-cb500']))}
<p class="n"><a href="/motos/">Ver todas las fichas de motos</a></p></section>`,
    faq: [
      ['¿Qué es obligatorio llevar en moto en 2026?', 'Desde el 1 de octubre de 2026: casco homologado y calzado cerrado que cubra todo el pie en todas las vías, y guantes de protección en vías interurbanas. Para el conductor y el pasajero.'],
      ['¿Son obligatorios los guantes en ciudad?', 'No. El reglamento los exige en vías interurbanas. En ciudad solo son obligatorios el casco y el calzado cerrado, aunque los guantes protegen igual.'],
      ['¿Puedo ir en moto con zapatillas?', 'Sí, si son cerradas y cubren todo el pie. Chanclas y sandalias no valen. La DGT recomienda, además, botas que cubran el tobillo.'],
      ['¿Es obligatorio el chaleco reflectante en moto?', 'Solo cuando te bajas y ocupas la calzada o el arcén de una vía interurbana, y en todas las vías si conduces por trabajo. Mientras circulas no, aunque ayuda a que te vean.'],
      ['¿Es obligatorio el airbag para ir en moto?', 'No para circular. Sí durante el curso para el permiso A. La DGT apoya un catálogo de airbags que cumplen los requisitos legales.'],
      ['¿Qué edad tiene que tener el pasajero de una moto?', 'Más de doce años, o más de siete si conduce su padre, madre, tutor o un adulto autorizado por ellos. Siempre con casco y en el asiento de detrás.'],
    ],
    fuentes: ['rd518', 'dgtmoto', 'ocug', 'eurof', 'dgtair'],
    cta: cta('Ya vas equipado: ahora, la moto al día — gratis, sin registro', 'Apunta en MotoAlDía la ITV, el seguro y el mantenimiento, y la app te avisa antes de que toque.'),
  });

  const guias = [itv, a2, rodaje, presion, invernaje, aceite, usada, frio, desfav, regalos, cadena, hielo, transf, cargador, candado, guantes, lluvia, equipo];

  // ---------- Índice ----------
  const t = 'Guías para moteros: ITV, carnés y más | MotoAlDía';
  const d = 'Guías claras para moteros novatos: la ITV y qué hacer si sale desfavorable, qué moto llevar con cada carné, la segunda mano, el rodaje, regalos y más.';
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
