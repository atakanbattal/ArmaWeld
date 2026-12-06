export default {
  order: 122,
  slug: 'celik-fiyati-degisince-teklif-malzeme-fiyat-endeksleme',
  key: 'p122_index',
  date: '2026-11-25',
  keywords: 'çelik fiyatı değişimi teklif, malzeme fiyat endeksleme, teklif geçerlilik süresi, fiyat ayarlama maddesi, çerçeve sipariş fiyat revizyonu, paslanmaz alaşım ek ücreti, kaynaklı parça fiyat, steel price index clause, Materialpreisgleitklausel, cláusula de revisión de precios acero, clause d\'indexation acier',
  related: ['kaynakli-imalat-fiyati', 'cerceve-siparis-kaynakli-parca-abruf', 'should-cost-hedef-fiyat-kaynakli-parca', 'fason-kaynak-sozlesmesi-maddeler'],
  tr: {
    title: 'Çelik Fiyatı Değişince Teklif Ne Olur? Malzeme Fiyat Endeksleme ve Teklif Geçerlilik Süresi',
    meta: 'Kaynaklı parça tekliflerinde çelik fiyatı dalgalanması nasıl yönetilir: teklif geçerlilik süresi, malzeme payını ayrı göstermek, endeks maddesi, eşik bandı, revizyon dönemi, döviz ve paslanmazda alaşım ek ücreti.',
    og: 'Çelik fiyatı ve malzeme fiyat endeksleme',
    tag: 'Tedarik Rehberi · Fiyat',
    h1: 'Çelik Fiyatı Değişince Teklif Ne Olur? Malzeme Fiyat Endeksleme ve Teklif Geçerlilik Süresi',
    crumb: 'Malzeme fiyat endeksleme',
    read: '6 dk okuma',
    body: `
<p>Kaynaklı bir parçanın maliyetinde çelik çoğu zaman en büyük kalemdir; parçanın yapısına göre toplam fiyatın üçte biri ile yarısından fazlası arasında değişebilir. Çelik fiyatı birkaç hafta içinde belirgin şekilde oynayabildiği için hem alıcı hem tedarikçi aynı soruyla karşılaşır: Teklif verildikten sonra malzeme pahalanırsa ya da ucuzlarsa ne olacak?</p>
<h2>Teklif Geçerlilik Süresi</h2>
<p>Tek seferlik siparişlerde en basit çözüm, teklifin belirli bir süre geçerli olmasıdır. Bu süre çoğunlukla birkaç gün ile birkaç hafta arasındadır. Süre içinde verilen sipariş teklif fiyatıyla üretilir; süre geçtikten sonra tedarikçi malzeme fiyatını güncelleyebilir. Alıcı açısından önemli olan, sürenin teklifte açıkça yazılı olmasıdır.</p>
<h2>Malzeme Payını Ayrı Göstermek</h2>
<p>Teklifte malzeme, işçilik ve yüzey işlem paylarının ayrı gösterilmesi şeffaflık sağlar. Fiyat değiştiğinde neyin değiştiği net görünür; işçilik ve kaynak maliyeti sabit kalırken yalnızca malzeme payı güncellenir. Bu yapı aynı zamanda <a href="should-cost-hedef-fiyat-kaynakli-parca.html">hedef fiyat (should-cost)</a> karşılaştırmasını da kolaylaştırır.</p>
<h2>Çerçeve Siparişlerde Endeks Maddesi</h2>
<p>Bir yıl veya daha uzun süreli <a href="cerceve-siparis-kaynakli-parca-abruf.html">çerçeve siparişlerde</a> sabit fiyat iki tarafı da riske sokar. Bu nedenle malzeme fiyat endeksleme maddesi kullanılır. İyi bir madde şunları tanımlar:</p>
<ul>
<li><strong>Referans:</strong> Hangi fiyatın esas alınacağı; bağımsız bir çelik fiyat endeksi veya tarafların kabul ettiği belgeli alış fiyatı.</li>
<li><strong>Başlangıç değeri:</strong> Teklifin hangi ayın fiyatıyla hesaplandığı.</li>
<li><strong>Eşik bandı:</strong> Örneğin ±%5 içindeki oynamalarda fiyat değişmez; bant aşılınca yalnızca aşan kısım yansıtılır.</li>
<li><strong>Revizyon dönemi:</strong> Fiyatın aylık değil, üç ayda bir gibi belirli aralıklarla güncellenmesi.</li>
<li><strong>Kapsam:</strong> Yalnızca malzeme payının endekslenmesi; işçilik ayrı ve genelde yıllık olarak konuşulur.</li>
<li><strong>Yön:</strong> Maddenin iki yönlü olması; fiyat düştüğünde de indirim yansıtılır.</li>
</ul>
<h2>Paslanmaz ve Alüminyumda Alaşım Ek Ücreti</h2>
<p>Paslanmaz çelikte fiyatın önemli kısmı nikel, krom ve molibden fiyatına bağlıdır. Avrupa'da üreticiler bunu aylık alaşım ek ücreti (Legierungszuschlag) olarak ayrı yayımlar. Paslanmaz parçalarda baz fiyat ile alaşım ek ücretinin ayrı izlenmesi yaygın bir yöntemdir (bkz. <a href="paslanmaz-celik-imalat.html">paslanmaz çelik imalat</a>).</p>
<h2>Malzeme Rezervasyonu ve Müşteri Malzemesi</h2>
<ul>
<li><strong>Siparişle birlikte malzeme alımı:</strong> Sipariş onayıyla malzemenin hemen satın alınması fiyatı kilitler; üretim tarihi ileride olsa bile.</li>
<li><strong>Stok anlaşması:</strong> Düzenli tüketimde belirli sac ve profillerin tedarikçide stoklanması, hem fiyat hem teslim süresi riskini azaltır.</li>
<li><strong>Müşteri malzemesi:</strong> Büyük alıcılar çeliği kendi anlaşmalarıyla alıp tedarikçiye gönderebilir; bu durumda tedarikçi yalnızca işçilik fiyatlar (bkz. <a href="musteri-malzemesiyle-fason-kaynak.html">müşteri malzemesiyle fason kaynak</a>).</li>
</ul>
<h2>Döviz</h2>
<p>İhracat siparişlerinde teklif genellikle euro cinsinden verilir. Türkiye'de çelik alımı çoğunlukla dolar bazlı fiyatlandığı için euro/dolar paritesi de malzeme maliyetini etkiler. Uzun vadeli anlaşmalarda para birimi ve kur esası baştan yazılmalıdır.</p>
<h2>Alıcı İçin Kontrol Listesi</h2>
<ul>
<li>Teklif geçerlilik süresi yazılı mı?</li>
<li>Malzeme payı ayrı görünüyor mu?</li>
<li>Endeks, başlangıç ayı, eşik ve revizyon dönemi tanımlı mı?</li>
<li>Madde iki yönlü mü?</li>
<li>Para birimi ve kur esası belli mi?</li>
</ul>
<div class="callout"><p><strong>ArmaWeld'de:</strong> Tekliflerimizde geçerlilik süresini açıkça yazıyoruz. Çerçeve siparişlerde malzeme payını ayrı gösterip iki yönlü bir fiyat ayarlama yöntemini birlikte belirleyebiliriz. <a href="../iletisim.html">Teklif isteyin →</a></p></div>
`,
    faq: [
      ['Teklif geçerlilik süresi ne kadar olmalı?', 'Çelik fiyatının oynaklığına göre genellikle birkaç gün ile birkaç hafta arasındadır; teklifte açıkça yazılmalıdır.'],
      ['Malzeme fiyat endeksleme nedir?', 'Uzun süreli anlaşmalarda malzeme payının bir referans fiyata göre belirli aralıklarla güncellenmesidir.'],
      ['Eşik bandı ne işe yarar?', 'Küçük oynamalarda fiyatın sürekli değişmesini önler; yalnızca bandı aşan değişim yansıtılır.'],
      ['Endeks maddesi fiyat düşünce de işler mi?', 'İşlemelidir. İyi bir madde iki yönlüdür.'],
      ['Paslanmazda fiyat neden daha oynak?', 'Nikel, krom ve molibden fiyatlarına bağlı alaşım ek ücreti nedeniyle.']
    ],
    cta_h3: 'Uzun vadeli tedarik için şeffaf fiyatlandırma',
    cta_p: 'Yıllık ihtiyacınızı ve çizimlerinizi gönderin; malzeme payı ayrı gösterilmiş teklifimizi hazırlayalım.',
    cta_btn: 'Teklif İste →'
  },
  en: {
    title: 'What Happens to a Quote When Steel Prices Move? Material Price Indexing and Quote Validity',
    meta: 'How to handle steel price swings in welded part quotes: quote validity, showing the material share separately, index clauses, threshold bands, review periods, currency and alloy surcharges for stainless.',
    og: 'Steel prices and material price indexing',
    tag: 'Sourcing Guide · Pricing',
    h1: 'What Happens to a Quote When Steel Prices Move? Material Price Indexing and Quote Validity',
    crumb: 'Material price indexing',
    read: '6 min read',
    body: `
<p>Steel is often the largest item in the cost of a welded part; depending on the design it can be anywhere from a third to more than half of the total price. Because steel prices can move noticeably within a few weeks, buyer and supplier face the same question: what happens if material gets more expensive, or cheaper, after the quote?</p>
<h2>Quote Validity</h2>
<p>For one-off orders the simplest solution is a quote that is valid for a defined period, usually a few days to a few weeks. Orders placed within that period are produced at the quoted price; after it expires the supplier may update the material price. What matters to the buyer is that the period is stated clearly in the quote.</p>
<h2>Showing the Material Share Separately</h2>
<p>Listing material, labour and surface treatment separately in the quote creates transparency. When the price changes, it is clear what changed: labour and welding cost stay the same while only the material share is updated. This structure also makes <a href="should-cost-hedef-fiyat-kaynakli-parca.html">should-cost</a> comparisons easier.</p>
<h2>Index Clauses in Frame Agreements</h2>
<p>In <a href="cerceve-siparis-kaynakli-parca-abruf.html">frame orders</a> running a year or longer, a fixed price puts both sides at risk. That is why material price index clauses are used. A good clause defines:</p>
<ul>
<li><strong>Reference:</strong> which price is used; an independent steel price index or a documented purchase price both sides accept.</li>
<li><strong>Base value:</strong> the month whose price the quote was based on.</li>
<li><strong>Threshold band:</strong> for example, no change within ±5%; once the band is exceeded only the excess is passed on.</li>
<li><strong>Review period:</strong> the price is updated at set intervals, such as quarterly, not monthly.</li>
<li><strong>Scope:</strong> only the material share is indexed; labour is handled separately, usually once a year.</li>
<li><strong>Direction:</strong> the clause works both ways, so decreases are passed on too.</li>
</ul>
<h2>Alloy Surcharges for Stainless and Aluminium</h2>
<p>A large part of the stainless steel price depends on nickel, chromium and molybdenum. In Europe, mills publish this as a monthly alloy surcharge. Tracking the base price and the alloy surcharge separately is a common method for stainless parts (see <a href="paslanmaz-celik-imalat.html">stainless steel fabrication</a>).</p>
<h2>Material Reservation and Customer-Supplied Material</h2>
<ul>
<li><strong>Buying material with the order:</strong> purchasing the material as soon as the order is confirmed locks the price, even if production is later.</li>
<li><strong>Stock agreement:</strong> for regular demand, keeping certain plates and sections in stock at the supplier reduces both price and lead-time risk.</li>
<li><strong>Customer-supplied material:</strong> large buyers can purchase steel under their own agreements and ship it to the supplier, who then prices labour only (see <a href="musteri-malzemesiyle-fason-kaynak.html">contract welding with customer material</a>).</li>
</ul>
<h2>Currency</h2>
<p>Export orders are usually quoted in euros. Steel in Turkey is mostly priced in US dollars, so the EUR/USD rate also affects material cost. In long-term agreements the currency and exchange-rate basis should be written down from the start.</p>
<h2>Buyer Checklist</h2>
<ul>
<li>Is the quote validity stated?</li>
<li>Is the material share shown separately?</li>
<li>Are the index, base month, threshold and review period defined?</li>
<li>Does the clause work both ways?</li>
<li>Are currency and exchange-rate basis clear?</li>
</ul>
<div class="callout"><p><strong>At ArmaWeld:</strong> our quotes state the validity period clearly. For frame orders we can show the material share separately and agree a two-way price adjustment method with you. <a href="../iletisim.html">Request a quote →</a></p></div>
`,
    faq: [
      ['How long should a quote be valid?', 'Depending on steel price volatility, usually a few days to a few weeks; it should be stated in the quote.'],
      ['What is material price indexing?', 'In long-term agreements, the material share is updated at set intervals against a reference price.'],
      ['What is a threshold band for?', 'It stops the price changing constantly for small moves; only the change beyond the band is passed on.'],
      ['Does an index clause apply when prices fall?', 'It should. A good clause works both ways.'],
      ['Why are stainless prices more volatile?', 'Because of the alloy surcharge linked to nickel, chromium and molybdenum prices.']
    ],
    cta_h3: 'Transparent pricing for long-term supply',
    cta_p: 'Send your annual demand and drawings; we will prepare a quote with the material share shown separately.',
    cta_btn: 'Request a Quote →'
  },
  de: {
    title: 'Was passiert mit dem Angebot, wenn der Stahlpreis schwankt? Materialpreisgleitklausel und Angebotsbindung',
    meta: 'Stahlpreisschwankungen in Angeboten für Schweißteile: Bindefrist, Materialanteil getrennt ausweisen, Preisgleitklausel, Schwellenband, Anpassungsintervall, Währung und Legierungszuschlag bei Edelstahl.',
    og: 'Stahlpreis und Materialpreisgleitklausel',
    tag: 'Einkaufsleitfaden · Preis',
    h1: 'Was passiert mit dem Angebot, wenn der Stahlpreis schwankt? Materialpreisgleitklausel und Angebotsbindung',
    crumb: 'Materialpreisgleitklausel',
    read: '6 Min. Lesezeit',
    body: `
<p>Stahl ist oft der größte Posten in den Kosten eines Schweißteils; je nach Konstruktion macht er ein Drittel bis mehr als die Hälfte des Gesamtpreises aus. Da sich Stahlpreise innerhalb weniger Wochen deutlich bewegen können, stehen Einkauf und Lieferant vor derselben Frage: Was passiert, wenn das Material nach dem Angebot teurer oder günstiger wird?</p>
<h2>Angebotsbindung</h2>
<p>Bei Einzelaufträgen ist die einfachste Lösung eine befristete Bindefrist, meist einige Tage bis einige Wochen. Innerhalb dieser Frist erteilte Aufträge werden zum Angebotspreis gefertigt; danach kann der Lieferant den Materialpreis anpassen. Für den Einkauf zählt, dass die Frist im Angebot klar steht.</p>
<h2>Materialanteil getrennt ausweisen</h2>
<p>Werden Material, Arbeit und Oberflächenbehandlung im Angebot getrennt ausgewiesen, entsteht Transparenz. Ändert sich der Preis, ist klar, was sich geändert hat: Arbeits- und Schweißkosten bleiben gleich, nur der Materialanteil wird angepasst. Das erleichtert auch den Vergleich mit einer <a href="should-cost-hedef-fiyat-kaynakli-parca.html">Should-Cost-Kalkulation</a>.</p>
<h2>Preisgleitklausel in Rahmenverträgen</h2>
<p>Bei <a href="cerceve-siparis-kaynakli-parca-abruf.html">Rahmenaufträgen</a> über ein Jahr oder länger ist ein Festpreis für beide Seiten ein Risiko. Deshalb werden Materialpreisgleitklauseln eingesetzt. Eine gute Klausel legt fest:</p>
<ul>
<li><strong>Referenz:</strong> welcher Preis gilt; ein unabhängiger Stahlpreisindex oder ein belegter Einkaufspreis, den beide Seiten akzeptieren.</li>
<li><strong>Basiswert:</strong> der Monat, auf dessen Preis das Angebot beruht.</li>
<li><strong>Schwellenband:</strong> zum Beispiel keine Änderung innerhalb von ±5 %; wird das Band überschritten, wird nur der übersteigende Teil weitergegeben.</li>
<li><strong>Anpassungsintervall:</strong> Anpassung in festen Abständen, etwa quartalsweise statt monatlich.</li>
<li><strong>Umfang:</strong> nur der Materialanteil wird indexiert; Arbeitskosten werden separat, meist jährlich, verhandelt.</li>
<li><strong>Richtung:</strong> die Klausel wirkt in beide Richtungen, auch Senkungen werden weitergegeben.</li>
</ul>
<h2>Legierungszuschlag bei Edelstahl und Aluminium</h2>
<p>Ein großer Teil des Edelstahlpreises hängt von Nickel, Chrom und Molybdän ab. In Europa veröffentlichen die Werke dies monatlich als Legierungszuschlag. Basispreis und Legierungszuschlag getrennt zu verfolgen, ist bei Edelstahlteilen üblich (siehe <a href="paslanmaz-celik-imalat.html">Edelstahlfertigung</a>).</p>
<h2>Materialreservierung und Beistellmaterial</h2>
<ul>
<li><strong>Materialkauf mit dem Auftrag:</strong> Wird das Material direkt nach Auftragsbestätigung gekauft, ist der Preis gesichert, auch wenn die Fertigung später erfolgt.</li>
<li><strong>Lagervereinbarung:</strong> Bei regelmäßigem Bedarf senkt die Bevorratung bestimmter Bleche und Profile beim Lieferanten Preis- und Lieferzeitrisiken.</li>
<li><strong>Beistellmaterial:</strong> Große Abnehmer können Stahl über eigene Verträge kaufen und beistellen; der Lieferant kalkuliert dann nur die Arbeit (siehe <a href="musteri-malzemesiyle-fason-kaynak.html">Lohnschweißen mit Beistellmaterial</a>).</li>
</ul>
<h2>Währung</h2>
<p>Exportaufträge werden meist in Euro angeboten. Stahl wird in der Türkei überwiegend in US-Dollar gehandelt, daher wirkt auch der EUR/USD-Kurs auf die Materialkosten. In langfristigen Verträgen sollten Währung und Kursbasis von Anfang an festgelegt werden.</p>
<h2>Checkliste für den Einkauf</h2>
<ul>
<li>Ist die Bindefrist angegeben?</li>
<li>Ist der Materialanteil getrennt ausgewiesen?</li>
<li>Sind Index, Basismonat, Schwelle und Anpassungsintervall definiert?</li>
<li>Wirkt die Klausel in beide Richtungen?</li>
<li>Sind Währung und Kursbasis klar?</li>
</ul>
<div class="callout"><p><strong>Bei ArmaWeld:</strong> Unsere Angebote nennen die Bindefrist klar. Bei Rahmenaufträgen können wir den Materialanteil getrennt ausweisen und mit Ihnen eine beidseitige Preisanpassung vereinbaren. <a href="../iletisim.html">Angebot anfordern →</a></p></div>
`,
    faq: [
      ['Wie lange sollte ein Angebot gültig sein?', 'Je nach Stahlpreisvolatilität meist einige Tage bis einige Wochen; die Frist sollte im Angebot stehen.'],
      ['Was ist eine Materialpreisgleitklausel?', 'In langfristigen Verträgen wird der Materialanteil in festen Abständen an einen Referenzpreis angepasst.'],
      ['Wozu dient ein Schwellenband?', 'Es verhindert ständige Preisänderungen bei kleinen Schwankungen; nur die Änderung über dem Band wird weitergegeben.'],
      ['Gilt die Klausel auch bei sinkenden Preisen?', 'Sie sollte. Eine gute Klausel wirkt in beide Richtungen.'],
      ['Warum schwanken Edelstahlpreise stärker?', 'Wegen des Legierungszuschlags, der an Nickel-, Chrom- und Molybdänpreise gekoppelt ist.']
    ],
    cta_h3: 'Transparente Preise für langfristige Belieferung',
    cta_p: 'Senden Sie Jahresbedarf und Zeichnungen; wir erstellen ein Angebot mit getrennt ausgewiesenem Materialanteil.',
    cta_btn: 'Angebot anfordern →'
  },
  es: {
    title: '¿Qué pasa con la oferta cuando cambia el precio del acero? Indexación del precio del material y validez de la oferta',
    meta: 'Cómo gestionar las variaciones del precio del acero en ofertas de piezas soldadas: validez de la oferta, parte de material por separado, cláusula de índice, banda umbral, periodo de revisión, divisa y recargo de aleación en inoxidable.',
    og: 'Precio del acero e indexación del material',
    tag: 'Guía de compras · Precio',
    h1: '¿Qué pasa con la oferta cuando cambia el precio del acero? Indexación del precio del material y validez de la oferta',
    crumb: 'Indexación del material',
    read: '6 min de lectura',
    body: `
<p>El acero suele ser la partida más grande en el coste de una pieza soldada; según el diseño puede suponer desde un tercio hasta más de la mitad del precio total. Como el precio del acero puede moverse de forma notable en pocas semanas, comprador y proveedor se enfrentan a la misma pregunta: ¿qué pasa si el material sube o baja después de la oferta?</p>
<h2>Validez de la oferta</h2>
<p>En pedidos puntuales, la solución más sencilla es una oferta válida durante un plazo definido, normalmente de unos días a unas semanas. Los pedidos realizados dentro del plazo se fabrican al precio ofertado; después, el proveedor puede actualizar el precio del material. Para el comprador lo importante es que el plazo figure claramente en la oferta.</p>
<h2>Mostrar la parte de material por separado</h2>
<p>Desglosar material, mano de obra y tratamiento superficial en la oferta aporta transparencia. Cuando cambia el precio, queda claro qué ha cambiado: la mano de obra y la soldadura se mantienen y solo se actualiza la parte de material. Esta estructura también facilita la comparación con un <a href="should-cost-hedef-fiyat-kaynakli-parca.html">cálculo should-cost</a>.</p>
<h2>Cláusulas de índice en pedidos marco</h2>
<p>En <a href="cerceve-siparis-kaynakli-parca-abruf.html">pedidos marco</a> de un año o más, un precio fijo supone un riesgo para ambas partes. Por eso se utilizan cláusulas de indexación del material. Una buena cláusula define:</p>
<ul>
<li><strong>Referencia:</strong> qué precio se toma; un índice independiente del acero o un precio de compra documentado aceptado por ambas partes.</li>
<li><strong>Valor base:</strong> el mes cuyo precio sirvió de base a la oferta.</li>
<li><strong>Banda umbral:</strong> por ejemplo, sin cambios dentro de ±5 %; si se supera, solo se traslada el exceso.</li>
<li><strong>Periodo de revisión:</strong> el precio se actualiza a intervalos fijos, por ejemplo trimestralmente y no cada mes.</li>
<li><strong>Alcance:</strong> solo se indexa la parte de material; la mano de obra se negocia aparte, normalmente una vez al año.</li>
<li><strong>Sentido:</strong> la cláusula funciona en ambos sentidos y también traslada las bajadas.</li>
</ul>
<h2>Recargo de aleación en inoxidable y aluminio</h2>
<p>Gran parte del precio del acero inoxidable depende del níquel, el cromo y el molibdeno. En Europa, las acerías publican un recargo de aleación mensual. Seguir por separado el precio base y el recargo es habitual en piezas de inoxidable (véase <a href="paslanmaz-celik-imalat.html">fabricación en inoxidable</a>).</p>
<h2>Reserva de material y material del cliente</h2>
<ul>
<li><strong>Compra de material con el pedido:</strong> comprar el material al confirmar el pedido fija el precio aunque la fabricación sea posterior.</li>
<li><strong>Acuerdo de stock:</strong> con demanda regular, tener ciertas chapas y perfiles en stock en el proveedor reduce el riesgo de precio y de plazo.</li>
<li><strong>Material del cliente:</strong> los grandes compradores pueden comprar el acero con sus propios acuerdos y enviarlo al proveedor, que solo cotiza la mano de obra (véase <a href="musteri-malzemesiyle-fason-kaynak.html">soldadura a façon con material del cliente</a>).</li>
</ul>
<h2>Divisa</h2>
<p>Los pedidos de exportación suelen ofertarse en euros. En Turquía el acero se cotiza mayoritariamente en dólares, por lo que el tipo EUR/USD también influye en el coste del material. En acuerdos a largo plazo conviene fijar desde el principio la divisa y la base del tipo de cambio.</p>
<h2>Lista de control para el comprador</h2>
<ul>
<li>¿Figura la validez de la oferta?</li>
<li>¿Se muestra la parte de material por separado?</li>
<li>¿Están definidos el índice, el mes base, el umbral y el periodo de revisión?</li>
<li>¿La cláusula funciona en ambos sentidos?</li>
<li>¿Están claras la divisa y la base del tipo de cambio?</li>
</ul>
<div class="callout"><p><strong>En ArmaWeld:</strong> nuestras ofertas indican claramente el plazo de validez. En pedidos marco podemos mostrar la parte de material por separado y acordar con usted un método de ajuste de precio en ambos sentidos. <a href="../iletisim.html">Solicitar oferta →</a></p></div>
`,
    faq: [
      ['¿Cuánto tiempo debe ser válida una oferta?', 'Según la volatilidad del acero, normalmente de unos días a unas semanas; debe figurar en la oferta.'],
      ['¿Qué es la indexación del precio del material?', 'En acuerdos a largo plazo, la parte de material se actualiza a intervalos fijos según un precio de referencia.'],
      ['¿Para qué sirve una banda umbral?', 'Evita cambios constantes de precio por pequeñas variaciones; solo se traslada la variación que supera la banda.'],
      ['¿La cláusula se aplica también si el precio baja?', 'Debería. Una buena cláusula funciona en ambos sentidos.'],
      ['¿Por qué el precio del inoxidable es más volátil?', 'Por el recargo de aleación ligado al níquel, el cromo y el molibdeno.']
    ],
    cta_h3: 'Precios transparentes para suministro a largo plazo',
    cta_p: 'Envíe su demanda anual y sus planos; prepararemos una oferta con la parte de material desglosada.',
    cta_btn: 'Solicitar oferta →'
  },
  fr: {
    title: 'Que devient le devis quand le prix de l\'acier bouge ? Indexation du prix matière et durée de validité',
    meta: 'Gérer les variations du prix de l\'acier dans les devis de pièces soudées : durée de validité, part matière séparée, clause d\'indexation, seuil, période de révision, devise et surcharge d\'alliage pour l\'inox.',
    og: 'Prix de l\'acier et indexation matière',
    tag: 'Guide achats · Prix',
    h1: 'Que devient le devis quand le prix de l\'acier bouge ? Indexation du prix matière et durée de validité',
    crumb: 'Indexation matière',
    read: '6 min de lecture',
    body: `
<p>L'acier est souvent le premier poste de coût d'une pièce soudée ; selon la conception, il représente d'un tiers à plus de la moitié du prix total. Comme le prix de l'acier peut varier nettement en quelques semaines, acheteur et fournisseur se posent la même question : que se passe-t-il si la matière augmente, ou baisse, après le devis ?</p>
<h2>Durée de validité du devis</h2>
<p>Pour une commande ponctuelle, la solution la plus simple est un devis valable pendant une durée définie, généralement de quelques jours à quelques semaines. Les commandes passées dans ce délai sont fabriquées au prix du devis ; ensuite, le fournisseur peut actualiser le prix matière. L'important pour l'acheteur est que la durée figure clairement sur le devis.</p>
<h2>Montrer la part matière séparément</h2>
<p>Détailler matière, main-d'œuvre et traitement de surface dans le devis apporte de la transparence. Quand le prix change, on voit clairement ce qui a changé : la main-d'œuvre et le soudage restent identiques, seule la part matière est actualisée. Cette structure facilite aussi la comparaison avec un <a href="should-cost-hedef-fiyat-kaynakli-parca.html">calcul de should-cost</a>.</p>
<h2>Clause d'indexation dans les contrats-cadres</h2>
<p>Dans les <a href="cerceve-siparis-kaynakli-parca-abruf.html">commandes-cadres</a> d'un an ou plus, un prix ferme fait courir un risque aux deux parties. On utilise donc des clauses d'indexation matière. Une bonne clause définit :</p>
<ul>
<li><strong>La référence :</strong> quel prix sert de base ; un indice acier indépendant ou un prix d'achat justifié accepté par les deux parties.</li>
<li><strong>La valeur de base :</strong> le mois dont le prix a servi au devis.</li>
<li><strong>Le seuil :</strong> par exemple pas de changement dans une plage de ±5 % ; au-delà, seul l'excédent est répercuté.</li>
<li><strong>La période de révision :</strong> actualisation à intervalles fixes, par exemple trimestrielle plutôt que mensuelle.</li>
<li><strong>Le périmètre :</strong> seule la part matière est indexée ; la main-d'œuvre se négocie à part, en général une fois par an.</li>
<li><strong>Le sens :</strong> la clause joue dans les deux sens, les baisses sont aussi répercutées.</li>
</ul>
<h2>Surcharge d'alliage pour l'inox et l'aluminium</h2>
<p>Une grande partie du prix de l'inox dépend du nickel, du chrome et du molybdène. En Europe, les aciéries publient une surcharge d'alliage mensuelle. Suivre séparément le prix de base et la surcharge est courant pour les pièces inox (voir <a href="paslanmaz-celik-imalat.html">fabrication inox</a>).</p>
<h2>Réservation matière et matière fournie par le client</h2>
<ul>
<li><strong>Achat matière à la commande :</strong> acheter la matière dès la confirmation fige le prix, même si la fabrication a lieu plus tard.</li>
<li><strong>Accord de stock :</strong> pour une demande régulière, stocker certaines tôles et profilés chez le fournisseur réduit les risques de prix et de délai.</li>
<li><strong>Matière fournie :</strong> les grands acheteurs peuvent acheter l'acier via leurs propres accords et l'envoyer au fournisseur, qui ne chiffre alors que la main-d'œuvre (voir <a href="musteri-malzemesiyle-fason-kaynak.html">soudage à façon avec matière fournie</a>).</li>
</ul>
<h2>Devise</h2>
<p>Les commandes export sont généralement chiffrées en euros. En Turquie, l'acier est surtout coté en dollars, donc le taux EUR/USD influe aussi sur le coût matière. Dans les accords long terme, la devise et la base de change doivent être fixées dès le départ.</p>
<h2>Check-list acheteur</h2>
<ul>
<li>La durée de validité est-elle indiquée ?</li>
<li>La part matière est-elle séparée ?</li>
<li>L'indice, le mois de base, le seuil et la période de révision sont-ils définis ?</li>
<li>La clause joue-t-elle dans les deux sens ?</li>
<li>La devise et la base de change sont-elles claires ?</li>
</ul>
<div class="callout"><p><strong>Chez ArmaWeld :</strong> nos devis indiquent clairement la durée de validité. Pour les commandes-cadres, nous pouvons séparer la part matière et convenir avec vous d'une méthode d'ajustement dans les deux sens. <a href="../iletisim.html">Demander un devis →</a></p></div>
`,
    faq: [
      ['Combien de temps un devis doit-il être valable ?', 'Selon la volatilité de l\'acier, généralement de quelques jours à quelques semaines ; la durée doit figurer sur le devis.'],
      ['Qu\'est-ce que l\'indexation du prix matière ?', 'Dans les accords long terme, la part matière est actualisée à intervalles fixes selon un prix de référence.'],
      ['À quoi sert un seuil ?', 'Il évite des changements de prix permanents pour de petites variations ; seule la variation au-delà du seuil est répercutée.'],
      ['La clause s\'applique-t-elle aussi à la baisse ?', 'Elle le devrait. Une bonne clause joue dans les deux sens.'],
      ['Pourquoi le prix de l\'inox est-il plus volatil ?', 'À cause de la surcharge d\'alliage liée aux prix du nickel, du chrome et du molybdène.']
    ],
    cta_h3: 'Des prix transparents pour un approvisionnement durable',
    cta_p: 'Envoyez votre besoin annuel et vos plans ; nous préparons un devis avec la part matière séparée.',
    cta_btn: 'Demander un devis →'
  },
  it: {
    title: 'Cosa succede all\'offerta quando il prezzo dell\'acciaio cambia? Indicizzazione del materiale e validità dell\'offerta',
    meta: 'Come gestire le oscillazioni del prezzo dell\'acciaio nelle offerte di pezzi saldati: validità, quota materiale separata, clausola di indicizzazione, soglia, periodo di revisione, valuta ed extra lega per l\'inox.',
    og: 'Prezzo dell\'acciaio e indicizzazione',
    tag: 'Guida acquisti · Prezzo',
    h1: 'Cosa succede all\'offerta quando il prezzo dell\'acciaio cambia? Indicizzazione del materiale e validità dell\'offerta',
    crumb: 'Indicizzazione del materiale',
    read: '6 min di lettura',
    body: `
<p>L'acciaio è spesso la voce più grande nel costo di un pezzo saldato; a seconda del progetto va da un terzo a oltre la metà del prezzo totale. Poiché il prezzo dell'acciaio può muoversi sensibilmente in poche settimane, buyer e fornitore si trovano davanti alla stessa domanda: cosa succede se il materiale aumenta, o cala, dopo l'offerta?</p>
<h2>Validità dell'offerta</h2>
<p>Per ordini singoli la soluzione più semplice è un'offerta valida per un periodo definito, di solito da pochi giorni a qualche settimana. Gli ordini emessi entro quel periodo vengono prodotti al prezzo offerto; dopo, il fornitore può aggiornare il prezzo del materiale. Per il buyer conta che il periodo sia scritto chiaramente nell'offerta.</p>
<h2>Mostrare la quota materiale separata</h2>
<p>Separare in offerta materiale, manodopera e trattamento superficiale crea trasparenza. Quando il prezzo cambia è chiaro cosa è cambiato: manodopera e saldatura restano uguali e si aggiorna solo la quota materiale. Questa struttura facilita anche il confronto con un <a href="should-cost-hedef-fiyat-kaynakli-parca.html">calcolo should-cost</a>.</p>
<h2>Clausola di indicizzazione negli ordini quadro</h2>
<p>Negli <a href="cerceve-siparis-kaynakli-parca-abruf.html">ordini quadro</a> di un anno o più, un prezzo fisso espone entrambe le parti a un rischio. Per questo si usano clausole di indicizzazione del materiale. Una buona clausola definisce:</p>
<ul>
<li><strong>Riferimento:</strong> quale prezzo si usa; un indice indipendente dell'acciaio o un prezzo d'acquisto documentato accettato da entrambi.</li>
<li><strong>Valore base:</strong> il mese il cui prezzo ha fatto da base all'offerta.</li>
<li><strong>Soglia:</strong> per esempio nessuna variazione entro ±5 %; oltre la soglia si trasferisce solo l'eccedenza.</li>
<li><strong>Periodo di revisione:</strong> aggiornamento a intervalli fissi, per esempio trimestrale invece che mensile.</li>
<li><strong>Ambito:</strong> si indicizza solo la quota materiale; la manodopera si tratta a parte, di solito una volta l'anno.</li>
<li><strong>Direzione:</strong> la clausola vale in entrambi i sensi, anche i ribassi vengono trasferiti.</li>
</ul>
<h2>Extra lega per inox e alluminio</h2>
<p>Gran parte del prezzo dell'inox dipende da nichel, cromo e molibdeno. In Europa le acciaierie pubblicano un extra lega mensile. Seguire separatamente prezzo base ed extra lega è prassi comune per i pezzi in inox (vedi <a href="paslanmaz-celik-imalat.html">lavorazione inox</a>).</p>
<h2>Prenotazione del materiale e materiale del cliente</h2>
<ul>
<li><strong>Acquisto del materiale con l'ordine:</strong> acquistare il materiale alla conferma dell'ordine blocca il prezzo, anche se la produzione è successiva.</li>
<li><strong>Accordo di stock:</strong> con domanda regolare, tenere a stock dal fornitore certe lamiere e profili riduce il rischio su prezzo e tempi.</li>
<li><strong>Materiale del cliente:</strong> i grandi buyer possono acquistare l'acciaio con i propri accordi e spedirlo al fornitore, che quota solo la lavorazione (vedi <a href="musteri-malzemesiyle-fason-kaynak.html">saldatura conto terzi con materiale del cliente</a>).</li>
</ul>
<h2>Valuta</h2>
<p>Gli ordini export sono di solito quotati in euro. In Turchia l'acciaio è prezzato soprattutto in dollari, quindi anche il cambio EUR/USD incide sul costo del materiale. Negli accordi a lungo termine valuta e base di cambio vanno fissate fin dall'inizio.</p>
<h2>Checklist per il buyer</h2>
<ul>
<li>La validità dell'offerta è indicata?</li>
<li>La quota materiale è separata?</li>
<li>Indice, mese base, soglia e periodo di revisione sono definiti?</li>
<li>La clausola vale in entrambi i sensi?</li>
<li>Valuta e base di cambio sono chiare?</li>
</ul>
<div class="callout"><p><strong>In ArmaWeld:</strong> le nostre offerte indicano chiaramente la validità. Negli ordini quadro possiamo separare la quota materiale e concordare con voi un metodo di adeguamento prezzo in entrambi i sensi. <a href="../iletisim.html">Richiedi offerta →</a></p></div>
`,
    faq: [
      ['Quanto deve durare la validità di un\'offerta?', 'In base alla volatilità dell\'acciaio, di solito da pochi giorni a qualche settimana; va indicata nell\'offerta.'],
      ['Cos\'è l\'indicizzazione del prezzo del materiale?', 'Negli accordi a lungo termine la quota materiale viene aggiornata a intervalli fissi rispetto a un prezzo di riferimento.'],
      ['A cosa serve la soglia?', 'Evita variazioni continue del prezzo per piccoli movimenti; si trasferisce solo la variazione oltre la soglia.'],
      ['La clausola vale anche se il prezzo scende?', 'Dovrebbe. Una buona clausola vale in entrambi i sensi.'],
      ['Perché il prezzo dell\'inox è più volatile?', 'Per l\'extra lega legato ai prezzi di nichel, cromo e molibdeno.']
    ],
    cta_h3: 'Prezzi trasparenti per forniture a lungo termine',
    cta_p: 'Inviateci il fabbisogno annuo e i disegni; prepariamo un\'offerta con la quota materiale separata.',
    cta_btn: 'Richiedi offerta →'
  },
  nl: {
    title: 'Wat gebeurt er met de offerte als de staalprijs verandert? Materiaalprijsindexering en geldigheid',
    meta: 'Zo gaat u om met staalprijsschommelingen in offertes voor gelaste delen: geldigheidsduur, materiaalaandeel apart tonen, indexclausule, drempelband, herzieningsperiode, valuta en legeringstoeslag bij rvs.',
    og: 'Staalprijs en materiaalprijsindexering',
    tag: 'Inkoopgids · Prijs',
    h1: 'Wat gebeurt er met de offerte als de staalprijs verandert? Materiaalprijsindexering en geldigheid',
    crumb: 'Materiaalprijsindexering',
    read: '6 min lezen',
    body: `
<p>Staal is vaak de grootste post in de kostprijs van een gelast onderdeel; afhankelijk van het ontwerp is het een derde tot meer dan de helft van de totaalprijs. Omdat staalprijzen binnen enkele weken flink kunnen bewegen, staan inkoper en leverancier voor dezelfde vraag: wat gebeurt er als het materiaal na de offerte duurder of goedkoper wordt?</p>
<h2>Geldigheid van de offerte</h2>
<p>Bij eenmalige orders is de eenvoudigste oplossing een offerte die een bepaalde periode geldig is, meestal enkele dagen tot enkele weken. Orders binnen die periode worden tegen de offerteprijs gemaakt; daarna mag de leverancier de materiaalprijs bijwerken. Voor de inkoper is het belangrijk dat de periode duidelijk in de offerte staat.</p>
<h2>Materiaalaandeel apart tonen</h2>
<p>Materiaal, arbeid en oppervlaktebehandeling apart vermelden in de offerte geeft transparantie. Verandert de prijs, dan is duidelijk wat er veranderde: arbeid en laskosten blijven gelijk, alleen het materiaalaandeel wordt aangepast. Dat maakt ook vergelijking met een <a href="should-cost-hedef-fiyat-kaynakli-parca.html">should-cost-berekening</a> makkelijker.</p>
<h2>Indexclausule in raamcontracten</h2>
<p>Bij <a href="cerceve-siparis-kaynakli-parca-abruf.html">raamorders</a> van een jaar of langer is een vaste prijs een risico voor beide partijen. Daarom worden materiaalprijsindexclausules gebruikt. Een goede clausule legt vast:</p>
<ul>
<li><strong>Referentie:</strong> welke prijs geldt; een onafhankelijke staalprijsindex of een gedocumenteerde inkoopprijs die beide partijen accepteren.</li>
<li><strong>Basiswaarde:</strong> de maand waarop de offerteprijs is gebaseerd.</li>
<li><strong>Drempelband:</strong> bijvoorbeeld geen wijziging binnen ±5%; wordt de band overschreden, dan wordt alleen het meerdere doorberekend.</li>
<li><strong>Herzieningsperiode:</strong> aanpassing op vaste momenten, bijvoorbeeld per kwartaal in plaats van maandelijks.</li>
<li><strong>Reikwijdte:</strong> alleen het materiaalaandeel wordt geïndexeerd; arbeid wordt apart besproken, meestal jaarlijks.</li>
<li><strong>Richting:</strong> de clausule werkt beide kanten op, ook dalingen worden doorgegeven.</li>
</ul>
<h2>Legeringstoeslag bij rvs en aluminium</h2>
<p>Een groot deel van de rvs-prijs hangt af van nikkel, chroom en molybdeen. In Europa publiceren de staalfabrieken dit als maandelijkse legeringstoeslag. Basisprijs en legeringstoeslag apart volgen is gebruikelijk bij rvs-delen (zie <a href="paslanmaz-celik-imalat.html">rvs-productie</a>).</p>
<h2>Materiaalreservering en klantmateriaal</h2>
<ul>
<li><strong>Materiaal kopen bij de order:</strong> het materiaal direct na orderbevestiging inkopen zet de prijs vast, ook als de productie later is.</li>
<li><strong>Voorraadafspraak:</strong> bij regelmatige vraag verlaagt voorraad van bepaalde platen en profielen bij de leverancier zowel prijs- als levertijdrisico.</li>
<li><strong>Klantmateriaal:</strong> grote afnemers kunnen staal via eigen contracten kopen en naar de leverancier sturen, die dan alleen arbeid rekent (zie <a href="musteri-malzemesiyle-fason-kaynak.html">loonlassen met klantmateriaal</a>).</li>
</ul>
<h2>Valuta</h2>
<p>Exportorders worden meestal in euro geoffreerd. In Turkije wordt staal vooral in dollars geprijsd, dus ook de EUR/USD-koers werkt door in de materiaalkosten. Leg in langlopende afspraken valuta en koersbasis vanaf het begin vast.</p>
<h2>Checklist voor de inkoper</h2>
<ul>
<li>Staat de geldigheidsduur in de offerte?</li>
<li>Is het materiaalaandeel apart zichtbaar?</li>
<li>Zijn index, basismaand, drempel en herzieningsperiode vastgelegd?</li>
<li>Werkt de clausule beide kanten op?</li>
<li>Zijn valuta en koersbasis duidelijk?</li>
</ul>
<div class="callout"><p><strong>Bij ArmaWeld:</strong> onze offertes vermelden de geldigheidsduur duidelijk. Bij raamorders kunnen we het materiaalaandeel apart tonen en samen een prijsaanpassing in beide richtingen afspreken. <a href="../iletisim.html">Offerte aanvragen →</a></p></div>
`,
    faq: [
      ['Hoe lang moet een offerte geldig zijn?', 'Afhankelijk van de staalprijsvolatiliteit meestal enkele dagen tot enkele weken; het hoort in de offerte te staan.'],
      ['Wat is materiaalprijsindexering?', 'In langlopende afspraken wordt het materiaalaandeel op vaste momenten aangepast aan een referentieprijs.'],
      ['Waarvoor dient een drempelband?', 'Het voorkomt voortdurende prijswijzigingen bij kleine schommelingen; alleen de wijziging boven de band wordt doorberekend.'],
      ['Geldt de clausule ook als de prijs daalt?', 'Dat hoort zo. Een goede clausule werkt beide kanten op.'],
      ['Waarom schommelt de rvs-prijs meer?', 'Door de legeringstoeslag, gekoppeld aan nikkel-, chroom- en molybdeenprijzen.']
    ],
    cta_h3: 'Transparante prijzen voor langdurige levering',
    cta_p: 'Stuur uw jaarbehoefte en tekeningen; we maken een offerte met het materiaalaandeel apart.',
    cta_btn: 'Offerte aanvragen →'
  },
  no: {
    title: 'Hva skjer med tilbudet når stålprisen endres? Materialprisindeksering og vedståelsesfrist',
    meta: 'Slik håndteres svingninger i stålprisen i tilbud på sveiste deler: vedståelsesfrist, materialandel vist separat, indeksklausul, terskelbånd, revisjonsperiode, valuta og legeringstillegg for rustfritt.',
    og: 'Stålpris og materialprisindeksering',
    tag: 'Innkjøpsguide · Pris',
    h1: 'Hva skjer med tilbudet når stålprisen endres? Materialprisindeksering og vedståelsesfrist',
    crumb: 'Materialprisindeksering',
    read: '6 min lesing',
    body: `
<p>Stål er ofte den største posten i kostnaden for en sveist del; avhengig av konstruksjonen utgjør det fra en tredjedel til over halvparten av totalprisen. Fordi stålprisen kan bevege seg merkbart i løpet av noen uker, står innkjøper og leverandør overfor samme spørsmål: Hva skjer hvis materialet blir dyrere, eller billigere, etter tilbudet?</p>
<h2>Vedståelsesfrist</h2>
<p>For enkeltordrer er den enkleste løsningen et tilbud med en bestemt gyldighet, vanligvis fra noen dager til noen uker. Ordrer innenfor fristen produseres til tilbudsprisen; etterpå kan leverandøren oppdatere materialprisen. For innkjøperen er det viktig at fristen står tydelig i tilbudet.</p>
<h2>Vis materialandelen separat</h2>
<p>Når materiale, arbeid og overflatebehandling vises hver for seg i tilbudet, blir det åpenhet. Endres prisen, er det tydelig hva som endret seg: arbeid og sveisekostnad er uendret, bare materialandelen oppdateres. Det gjør også sammenligning med en <a href="should-cost-hedef-fiyat-kaynakli-parca.html">should-cost-beregning</a> enklere.</p>
<h2>Indeksklausul i rammeavtaler</h2>
<p>I <a href="cerceve-siparis-kaynakli-parca-abruf.html">rammeordrer</a> på ett år eller mer er fastpris en risiko for begge parter. Derfor brukes materialprisindeksering. En god klausul fastsetter:</p>
<ul>
<li><strong>Referanse:</strong> hvilken pris som gjelder; en uavhengig stålprisindeks eller en dokumentert innkjøpspris begge parter godtar.</li>
<li><strong>Basisverdi:</strong> måneden tilbudsprisen bygger på.</li>
<li><strong>Terskelbånd:</strong> for eksempel ingen endring innenfor ±5 %; overskrides båndet, videreføres bare overskytende del.</li>
<li><strong>Revisjonsperiode:</strong> prisen justeres med faste mellomrom, for eksempel kvartalsvis i stedet for månedlig.</li>
<li><strong>Omfang:</strong> bare materialandelen indekseres; arbeid forhandles separat, som regel årlig.</li>
<li><strong>Retning:</strong> klausulen virker begge veier, også prisfall videreføres.</li>
</ul>
<h2>Legeringstillegg for rustfritt og aluminium</h2>
<p>En stor del av prisen på rustfritt stål avhenger av nikkel, krom og molybden. I Europa publiserer stålverkene dette som et månedlig legeringstillegg. Å følge basispris og legeringstillegg hver for seg er vanlig for rustfrie deler (se <a href="paslanmaz-celik-imalat.html">rustfri produksjon</a>).</p>
<h2>Materialreservasjon og kundelevert materiale</h2>
<ul>
<li><strong>Materialkjøp med ordren:</strong> å kjøpe materialet straks ordren er bekreftet låser prisen, selv om produksjonen kommer senere.</li>
<li><strong>Lageravtale:</strong> ved jevn etterspørsel reduserer lager av bestemte plater og profiler hos leverandøren både pris- og leveringstidsrisiko.</li>
<li><strong>Kundelevert materiale:</strong> store innkjøpere kan kjøpe stål på egne avtaler og sende det til leverandøren, som da bare priser arbeidet (se <a href="musteri-malzemesiyle-fason-kaynak.html">leiesveising med kundelevert materiale</a>).</li>
</ul>
<h2>Valuta</h2>
<p>Eksportordrer prises vanligvis i euro. Stål i Tyrkia prises for det meste i dollar, så EUR/USD-kursen påvirker også materialkostnaden. I langsiktige avtaler bør valuta og kursgrunnlag skrives ned fra starten.</p>
<h2>Sjekkliste for innkjøperen</h2>
<ul>
<li>Står vedståelsesfristen i tilbudet?</li>
<li>Vises materialandelen separat?</li>
<li>Er indeks, basismåned, terskel og revisjonsperiode definert?</li>
<li>Virker klausulen begge veier?</li>
<li>Er valuta og kursgrunnlag klart?</li>
</ul>
<div class="callout"><p><strong>Hos ArmaWeld:</strong> tilbudene våre oppgir vedståelsesfristen tydelig. For rammeordrer kan vi vise materialandelen separat og avtale en prisjustering som virker begge veier. <a href="../iletisim.html">Be om tilbud →</a></p></div>
`,
    faq: [
      ['Hvor lenge bør et tilbud gjelde?', 'Avhengig av stålprisens volatilitet, vanligvis noen dager til noen uker; fristen bør stå i tilbudet.'],
      ['Hva er materialprisindeksering?', 'I langsiktige avtaler justeres materialandelen med faste mellomrom mot en referansepris.'],
      ['Hva er et terskelbånd til?', 'Det hindrer stadige prisendringer ved små svingninger; bare endringen utover båndet videreføres.'],
      ['Gjelder klausulen også når prisen faller?', 'Det bør den. En god klausul virker begge veier.'],
      ['Hvorfor svinger prisen på rustfritt mer?', 'På grunn av legeringstillegget knyttet til prisene på nikkel, krom og molybden.']
    ],
    cta_h3: 'Åpen prising for langsiktig levering',
    cta_p: 'Send årsbehov og tegninger; vi lager et tilbud med materialandelen vist separat.',
    cta_btn: 'Be om tilbud →'
  }
};
