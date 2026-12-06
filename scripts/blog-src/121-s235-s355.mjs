export default {
  order: 121,
  slug: 's235-mi-s355-mi-celik-kalitesi-secimi',
  key: 'p121_s235',
  date: '2026-11-20',
  keywords: 'S235 S355 farkı, S235JR S355J2 karşılaştırma, St37 St52 farkı, kaynaklı parça çelik kalitesi seçimi, S355 ağırlık tasarrufu, S355 ön ısıtma, karbon eşdeğeri CEV, S235 vs S355 difference, S235 oder S355, S235 o S355, S235 ou S355',
  related: ['s355jr-s355j2-s355k2-s355nl-farki', 'malzeme-sertifikasi-en-10204-3-1', 'kaynakli-parcada-agirlik-azaltma-hafifletme', 'kaynakli-baglantilarda-yorulma-fat-sinifi'],
  tr: {
    title: 'S235 mi S355 mi? Kaynaklı Parçada Çelik Kalitesi Seçimi',
    meta: 'S235 ile S355 arasındaki fark: akma dayanımı, fiyat, ağırlık, kaynak kabiliyeti, ön ısıtma, yorulma ve galvaniz. Hangi durumda S355 gerçekten kazandırır, hangi durumda kazandırmaz?',
    og: 'S235 mi S355 mi? Çelik kalitesi seçimi',
    tag: 'Malzeme · Tasarım',
    h1: 'S235 mi S355 mi? Kaynaklı Parçada Çelik Kalitesi Seçimi',
    crumb: 'S235 mi S355 mi',
    read: '7 dk okuma',
    body: `
<p>Teklif isteyen firmaların sık sorduğu sorulardan biri şudur: "Çizimde S235 yazıyor, S355 kullansak daha mı iyi olur?" ya da tersi: "S355 yerine S235 ile maliyeti düşürebilir miyiz?" Cevap parçanın neye göre boyutlandırıldığına bağlıdır. Daha güçlü çelik her zaman daha iyi parça anlamına gelmez.</p>
<h2>Temel Fark: Akma Dayanımı</h2>
<p>EN 10025-2'ye göre isimdeki sayı, 16 mm'ye kadar kalınlıkta minimum akma dayanımını (MPa) gösterir. Eski Türk ve Alman piyasasında S235 için St37, S355 için St52 adları hâlâ kullanılır.</p>
<table>
<thead><tr><th>Özellik</th><th>S235JR</th><th>S355J2</th></tr></thead>
<tbody>
<tr><td>Min. akma dayanımı (t ≤ 16 mm)</td><td>235 MPa</td><td>355 MPa</td></tr>
<tr><td>Çekme dayanımı (3–100 mm)</td><td>360–510 MPa</td><td>470–630 MPa</td></tr>
<tr><td>Darbe testi</td><td>27 J, +20 °C</td><td>27 J, −20 °C</td></tr>
<tr><td>Maks. karbon eşdeğeri CEV (t ≤ 30 mm)</td><td>0,35</td><td>0,45</td></tr>
<tr><td>Elastisite modülü</td><td>210 GPa</td><td>210 GPa</td></tr>
</tbody>
</table>
<p>Akma dayanımı kalınlık arttıkça düşer; örneğin 40 mm üzerindeki S355 levhada değer 355 MPa'nın altındadır. Kalın parçalarda hesap bu kademeye göre yapılmalıdır.</p>
<h2>S355 Ne Zaman Gerçekten Kazandırır?</h2>
<ul>
<li><strong>Parça dayanıma göre boyutlandırılmışsa:</strong> Gerilme sınırı belirleyiciyse daha ince sac veya daha hafif profil kullanılabilir. Bu da malzeme, kaynak hacmi ve nakliye ağırlığını düşürür (bkz. <a href="kaynakli-parcada-agirlik-azaltma-hafifletme.html">ağırlık azaltma</a>).</li>
<li><strong>Düşük sıcaklıkta çalışma varsa:</strong> J2 kalitesi −20 °C'de darbe değeri garanti eder; dış ortamda kullanılan ekipmanlar için önemlidir.</li>
<li><strong>Kilo fiyatı farkı küçükse:</strong> Piyasada S355 ile S235 arasındaki fark çoğu zaman yüzde birkaç düzeyindedir; ağırlıktan kazanılan tasarruf bu farkı kolayca geçebilir.</li>
</ul>
<h2>S355 Ne Zaman Kazandırmaz?</h2>
<ul>
<li><strong>Rijitlik belirleyiciyse:</strong> Her iki çeliğin elastisite modülü aynıdır. Sehim, titreşim veya burkulma sınırındaki bir şase S355 ile daha rijit olmaz; kesit küçültülürse daha çok eğilir.</li>
<li><strong>Yorulma belirleyiciyse:</strong> Kaynaklı detayların yorulma dayanımı (FAT sınıfı) çelik kalitesinden neredeyse bağımsızdır. Dinamik yük altındaki bir bağlantıda S355 tek başına ömrü uzatmaz (bkz. <a href="kaynakli-baglantilarda-yorulma-fat-sinifi.html">yorulma ve FAT sınıfı</a>).</li>
<li><strong>Kesit zaten minimum sac kalınlığındaysa:</strong> Kaynak, işleme veya korozyon payı nedeniyle sac inceltilemiyorsa yüksek dayanımın getirisi yoktur.</li>
</ul>
<h2>Kaynak Kabiliyeti ve Ön Isıtma</h2>
<p>S235 ve S355 iyi kaynak edilen yapı çelikleridir; ikisi de G3Si1 / G4Si1 dolu tel ile MAG kaynağına uygundur. S355'in karbon eşdeğeri daha yüksek olduğu için kalın kesitlerde, düşük ısı girdisinde ve rijit bağlantılarda ön ısıtma ihtiyacı daha erken başlar. Bu, WPS'te ve maliyet hesabında dikkate alınır (bkz. <a href="on-isitma-hesaplama.html">ön ısıtma hesabı</a>).</p>
<h2>Galvaniz Yapılacaksa Silisyuma Bakın</h2>
<p>Sıcak daldırma galvanizde çeliğin silisyum ve fosfor içeriği kaplama kalınlığını etkiler. Bazı S355 dökümlerinde silisyum, kalın ve gevrek kaplama oluşturan aralığa düşebilir. Galvanizli parçalarda sipariş sırasında galvanize uygun kimyasal bileşim istenmelidir (bkz. <a href="sicak-daldirma-galvaniz-kaynakli-parca.html">sıcak daldırma galvaniz</a>).</p>
<h2>Çizimdeki Kaliteyi Değiştirmek</h2>
<p>Tedarikçi çizimdeki çelik kalitesini kendi başına değiştirmemelidir; daha yüksek dayanımlı bir kalite bile hesap, kaynak prosedürü ve belgeler açısından onay gerektirir. Doğru yol, ikame önerisini teklifte ayrı bir seçenek olarak sunmak ve müşterinin yazılı onayını almaktır. Her durumda malzeme <a href="malzeme-sertifikasi-en-10204-3-1.html">EN 10204 3.1 sertifikası</a> ile izlenebilir olmalıdır.</p>
<h2>Kısa Karar Rehberi</h2>
<ul>
<li>Statik yük, dayanım belirleyici, ağırlık önemli: <strong>S355</strong></li>
<li>Rijitlik veya sehim belirleyici, ince sac sınırı: <strong>S235</strong> genellikle yeterli</li>
<li>Dış ortam, düşük sıcaklık: <strong>S355J2</strong> veya daha tok kalite (bkz. <a href="s355jr-s355j2-s355k2-s355nl-farki.html">S355 kaliteleri</a>)</li>
<li>Dinamik yük: önce kaynak detayını iyileştirin, sonra kaliteyi seçin</li>
</ul>
<div class="callout"><p><strong>ArmaWeld'de:</strong> Teklif aşamasında çizimdeki kaliteyi esas alıyor, uygun durumlarda alternatif kaliteyi ağırlık ve fiyat farkıyla birlikte ayrı seçenek olarak sunuyoruz. Malzemeyi 3.1 sertifikasıyla ve döküm numarasıyla izliyoruz. <a href="../cizime-gore-imalat.html">Çizime göre imalat →</a></p></div>
`,
    faq: [
      ['S235 ile S355 arasındaki temel fark nedir?', 'Minimum akma dayanımı: 16 mm\'ye kadar S235 için 235 MPa, S355 için 355 MPa. Elastisite modülü ikisinde de aynıdır.'],
      ['St37 ve St52 ne demek?', 'Eski adlandırmadır; St37 yaklaşık S235\'e, St52 yaklaşık S355\'e karşılık gelir.'],
      ['S355 kullanmak parçayı daha rijit yapar mı?', 'Hayır. Rijitlik elastisite modülüne ve kesite bağlıdır; iki çelikte modül aynıdır.'],
      ['S355 kaynağında ön ısıtma gerekir mi?', 'İnce saclarda genellikle gerekmez; kalın ve rijit bağlantılarda S235\'e göre daha erken gerekir. WPS\'te belirlenir.'],
      ['Tedarikçi S235 yerine S355 kullanabilir mi?', 'Sadece müşterinin yazılı onayıyla. Kalite değişikliği hesap ve belgeleri etkiler.']
    ],
    cta_h3: 'Parçanız için doğru çelik kalitesini birlikte belirleyelim',
    cta_p: 'Çiziminizi gönderin; çizimdeki kaliteyle ve varsa alternatif kaliteyle teklif hazırlayalım.',
    cta_btn: 'Teklif İste →'
  },
  en: {
    title: 'S235 or S355? Choosing the Steel Grade for Welded Parts',
    meta: 'The difference between S235 and S355: yield strength, price, weight, weldability, preheat, fatigue and galvanizing. When S355 really saves money, and when it does not.',
    og: 'S235 or S355? Choosing the steel grade',
    tag: 'Materials · Design',
    h1: 'S235 or S355? Choosing the Steel Grade for Welded Parts',
    crumb: 'S235 or S355',
    read: '7 min read',
    body: `
<p>A question buyers often ask: "The drawing says S235. Would S355 be better?" Or the reverse: "Can we cut cost by using S235 instead of S355?" The answer depends on what governs the design of the part. A stronger steel does not automatically make a better part.</p>
<h2>The Basic Difference: Yield Strength</h2>
<p>Under EN 10025-2 the number in the name is the minimum yield strength (MPa) for thicknesses up to 16 mm. The old German designations St37 (≈ S235) and St52 (≈ S355) are still widely used.</p>
<table>
<thead><tr><th>Property</th><th>S235JR</th><th>S355J2</th></tr></thead>
<tbody>
<tr><td>Min. yield strength (t ≤ 16 mm)</td><td>235 MPa</td><td>355 MPa</td></tr>
<tr><td>Tensile strength (3–100 mm)</td><td>360–510 MPa</td><td>470–630 MPa</td></tr>
<tr><td>Impact test</td><td>27 J at +20 °C</td><td>27 J at −20 °C</td></tr>
<tr><td>Max. carbon equivalent CEV (t ≤ 30 mm)</td><td>0.35</td><td>0.45</td></tr>
<tr><td>Modulus of elasticity</td><td>210 GPa</td><td>210 GPa</td></tr>
</tbody>
</table>
<p>Yield strength drops as thickness increases; S355 plate over 40 mm, for example, is below 355 MPa. Thick parts must be calculated with the right thickness step.</p>
<h2>When S355 Really Pays Off</h2>
<ul>
<li><strong>The part is strength-governed:</strong> if stress is the limit, thinner plate or a lighter section can be used. That reduces material, weld volume and freight weight (see <a href="kaynakli-parcada-agirlik-azaltma-hafifletme.html">weight reduction</a>).</li>
<li><strong>Low service temperatures:</strong> J2 guarantees impact energy at −20 °C, which matters for outdoor equipment.</li>
<li><strong>The price gap per kg is small:</strong> S355 often costs only a few percent more than S235; the weight saving easily outweighs it.</li>
</ul>
<h2>When S355 Does Not Pay Off</h2>
<ul>
<li><strong>Stiffness governs:</strong> both steels have the same modulus of elasticity. A frame limited by deflection, vibration or buckling does not get stiffer with S355; if the section is reduced, it deflects more.</li>
<li><strong>Fatigue governs:</strong> the fatigue strength of welded details (FAT class) is practically independent of steel grade. In a dynamically loaded joint S355 alone does not extend life (see <a href="kaynakli-baglantilarda-yorulma-fat-sinifi.html">fatigue and FAT classes</a>).</li>
<li><strong>The section is already at minimum thickness:</strong> if welding, machining or corrosion allowance prevents a thinner plate, higher strength brings nothing.</li>
</ul>
<h2>Weldability and Preheat</h2>
<p>S235 and S355 are both readily weldable structural steels, and both suit MAG welding with G3Si1 / G4Si1 solid wire. Because S355 has a higher carbon equivalent, the need for preheat starts earlier in thick sections, at low heat input and in restrained joints. This is covered in the WPS and in the cost estimate (see <a href="on-isitma-hesaplama.html">preheat calculation</a>).</p>
<h2>If the Part Will Be Galvanized, Check Silicon</h2>
<p>In hot-dip galvanizing, the silicon and phosphorus content of the steel affects coating thickness. Some S355 heats fall into the silicon range that produces thick, brittle coatings. For galvanized parts, order steel with a chemistry suitable for galvanizing (see <a href="sicak-daldirma-galvaniz-kaynakli-parca.html">hot-dip galvanizing</a>).</p>
<h2>Changing the Grade on the Drawing</h2>
<p>A supplier should never change the steel grade on its own. Even a stronger grade needs approval because it affects calculations, welding procedures and documents. The right way is to offer the substitution as a separate option in the quote and get the customer's written approval. In every case the material must be traceable with an <a href="malzeme-sertifikasi-en-10204-3-1.html">EN 10204 3.1 certificate</a>.</p>
<h2>Quick Decision Guide</h2>
<ul>
<li>Static load, strength-governed, weight matters: <strong>S355</strong></li>
<li>Stiffness or deflection governs, minimum thickness reached: <strong>S235</strong> is usually enough</li>
<li>Outdoor use, low temperature: <strong>S355J2</strong> or a tougher grade (see <a href="s355jr-s355j2-s355k2-s355nl-farki.html">S355 grades</a>)</li>
<li>Dynamic load: improve the weld detail first, then choose the grade</li>
</ul>
<div class="callout"><p><strong>At ArmaWeld:</strong> we quote to the grade on the drawing and, where it makes sense, offer an alternative grade as a separate option with the weight and price difference. Material is traced by 3.1 certificate and heat number. <a href="../cizime-gore-imalat.html">Build-to-print manufacturing →</a></p></div>
`,
    faq: [
      ['What is the main difference between S235 and S355?', 'Minimum yield strength: 235 MPa for S235 and 355 MPa for S355 up to 16 mm. The modulus of elasticity is the same.'],
      ['What are St37 and St52?', 'Old designations; St37 roughly corresponds to S235 and St52 to S355.'],
      ['Does S355 make a part stiffer?', 'No. Stiffness depends on the modulus of elasticity and the section; the modulus is the same for both steels.'],
      ['Does S355 need preheat?', 'Usually not in thin plate; in thick, restrained joints it is needed earlier than with S235. The WPS defines it.'],
      ['May a supplier use S355 instead of S235?', 'Only with the customer\'s written approval. A grade change affects calculations and documents.']
    ],
    cta_h3: 'Let us choose the right steel grade for your part together',
    cta_p: 'Send your drawing; we will quote the specified grade and, where useful, an alternative.',
    cta_btn: 'Request a Quote →'
  },
  de: {
    title: 'S235 oder S355? Die richtige Stahlgüte für Schweißteile',
    meta: 'Der Unterschied zwischen S235 und S355: Streckgrenze, Preis, Gewicht, Schweißeignung, Vorwärmen, Ermüdung und Verzinken. Wann S355 wirklich Kosten spart und wann nicht.',
    og: 'S235 oder S355? Stahlgüte richtig wählen',
    tag: 'Werkstoffe · Konstruktion',
    h1: 'S235 oder S355? Die richtige Stahlgüte für Schweißteile',
    crumb: 'S235 oder S355',
    read: '7 Min. Lesezeit',
    body: `
<p>Eine häufige Frage im Einkauf: „Auf der Zeichnung steht S235. Wäre S355 besser?" Oder umgekehrt: „Können wir mit S235 statt S355 Kosten sparen?" Die Antwort hängt davon ab, was die Bemessung des Bauteils bestimmt. Ein festerer Stahl ergibt nicht automatisch ein besseres Bauteil.</p>
<h2>Der Grundunterschied: die Streckgrenze</h2>
<p>Nach EN 10025-2 gibt die Zahl im Namen die Mindeststreckgrenze (MPa) bis 16 mm Dicke an. Die alten Bezeichnungen St37 (≈ S235) und St52 (≈ S355) sind noch weit verbreitet.</p>
<table>
<thead><tr><th>Eigenschaft</th><th>S235JR</th><th>S355J2</th></tr></thead>
<tbody>
<tr><td>Mindeststreckgrenze (t ≤ 16 mm)</td><td>235 MPa</td><td>355 MPa</td></tr>
<tr><td>Zugfestigkeit (3–100 mm)</td><td>360–510 MPa</td><td>470–630 MPa</td></tr>
<tr><td>Kerbschlagprüfung</td><td>27 J bei +20 °C</td><td>27 J bei −20 °C</td></tr>
<tr><td>Max. Kohlenstoffäquivalent CEV (t ≤ 30 mm)</td><td>0,35</td><td>0,45</td></tr>
<tr><td>Elastizitätsmodul</td><td>210 GPa</td><td>210 GPa</td></tr>
</tbody>
</table>
<p>Die Streckgrenze sinkt mit zunehmender Dicke; S355-Blech über 40 mm liegt zum Beispiel unter 355 MPa. Dicke Bauteile müssen mit der passenden Dickenstufe berechnet werden.</p>
<h2>Wann S355 sich wirklich lohnt</h2>
<ul>
<li><strong>Das Bauteil ist festigkeitsbestimmt:</strong> Ist die Spannung die Grenze, sind dünnere Bleche oder leichtere Profile möglich. Das spart Material, Nahtvolumen und Frachtgewicht (siehe <a href="kaynakli-parcada-agirlik-azaltma-hafifletme.html">Gewichtsreduzierung</a>).</li>
<li><strong>Tiefe Einsatztemperaturen:</strong> J2 garantiert die Kerbschlagarbeit bei −20 °C, wichtig für Geräte im Freien.</li>
<li><strong>Der Preisunterschied pro kg ist klein:</strong> S355 kostet oft nur wenige Prozent mehr als S235; die Gewichtsersparnis gleicht das leicht aus.</li>
</ul>
<h2>Wann S355 sich nicht lohnt</h2>
<ul>
<li><strong>Die Steifigkeit ist maßgebend:</strong> Beide Stähle haben denselben E-Modul. Ein durch Durchbiegung, Schwingung oder Knicken begrenzter Rahmen wird mit S355 nicht steifer; bei kleinerem Querschnitt biegt er sich stärker durch.</li>
<li><strong>Die Ermüdung ist maßgebend:</strong> Die Ermüdungsfestigkeit geschweißter Details (FAT-Klasse) ist praktisch unabhängig von der Stahlgüte. In einer dynamisch belasteten Verbindung verlängert S355 allein die Lebensdauer nicht (siehe <a href="kaynakli-baglantilarda-yorulma-fat-sinifi.html">Ermüdung und FAT-Klassen</a>).</li>
<li><strong>Der Querschnitt ist bereits minimal:</strong> Verhindern Schweiß-, Bearbeitungs- oder Korrosionszugaben ein dünneres Blech, bringt höhere Festigkeit nichts.</li>
</ul>
<h2>Schweißeignung und Vorwärmen</h2>
<p>S235 und S355 sind gut schweißbare Baustähle und eignen sich beide für das MAG-Schweißen mit G3Si1- / G4Si1-Massivdraht. Da S355 ein höheres Kohlenstoffäquivalent hat, beginnt die Vorwärmpflicht bei dicken Querschnitten, geringer Streckenenergie und steifen Verbindungen früher. Das wird in der WPS und in der Kalkulation berücksichtigt (siehe <a href="on-isitma-hesaplama.html">Vorwärmberechnung</a>).</p>
<h2>Bei Feuerverzinkung auf Silizium achten</h2>
<p>Beim Feuerverzinken beeinflussen Silizium- und Phosphorgehalt die Schichtdicke. Manche S355-Schmelzen liegen im Siliziumbereich, der dicke, spröde Überzüge erzeugt. Für verzinkte Teile sollte verzinkungsgeeigneter Stahl bestellt werden (siehe <a href="sicak-daldirma-galvaniz-kaynakli-parca.html">Feuerverzinkung</a>).</p>
<h2>Die Güte auf der Zeichnung ändern</h2>
<p>Ein Lieferant darf die Stahlgüte nie eigenmächtig ändern. Auch eine festere Güte braucht eine Freigabe, weil sie Berechnung, Schweißverfahren und Dokumente betrifft. Richtig ist, die Substitution im Angebot als eigene Option anzubieten und die schriftliche Freigabe des Kunden einzuholen. In jedem Fall muss das Material mit einem <a href="malzeme-sertifikasi-en-10204-3-1.html">Abnahmeprüfzeugnis EN 10204 3.1</a> rückverfolgbar sein.</p>
<h2>Kurze Entscheidungshilfe</h2>
<ul>
<li>Statische Last, festigkeitsbestimmt, Gewicht wichtig: <strong>S355</strong></li>
<li>Steifigkeit oder Durchbiegung maßgebend, Mindestdicke erreicht: <strong>S235</strong> reicht meist</li>
<li>Außeneinsatz, tiefe Temperatur: <strong>S355J2</strong> oder zäher (siehe <a href="s355jr-s355j2-s355k2-s355nl-farki.html">S355-Güten</a>)</li>
<li>Dynamische Last: erst das Nahtdetail verbessern, dann die Güte wählen</li>
</ul>
<div class="callout"><p><strong>Bei ArmaWeld:</strong> Wir kalkulieren mit der Güte der Zeichnung und bieten, wo sinnvoll, eine alternative Güte als eigene Option mit Gewichts- und Preisunterschied an. Das Material verfolgen wir über 3.1-Zeugnis und Schmelzennummer. <a href="../cizime-gore-imalat.html">Fertigung nach Zeichnung →</a></p></div>
`,
    faq: [
      ['Was ist der Hauptunterschied zwischen S235 und S355?', 'Die Mindeststreckgrenze: 235 MPa für S235 und 355 MPa für S355 bis 16 mm. Der E-Modul ist gleich.'],
      ['Was bedeuten St37 und St52?', 'Alte Bezeichnungen; St37 entspricht etwa S235, St52 etwa S355.'],
      ['Wird ein Bauteil mit S355 steifer?', 'Nein. Die Steifigkeit hängt vom E-Modul und vom Querschnitt ab; der E-Modul ist bei beiden gleich.'],
      ['Muss S355 vorgewärmt werden?', 'Bei dünnem Blech meist nicht; bei dicken, steifen Verbindungen früher als S235. Die WPS legt es fest.'],
      ['Darf ein Lieferant S355 statt S235 verwenden?', 'Nur mit schriftlicher Freigabe des Kunden. Ein Gütewechsel betrifft Berechnung und Dokumente.']
    ],
    cta_h3: 'Wählen wir gemeinsam die richtige Stahlgüte für Ihr Bauteil',
    cta_p: 'Senden Sie uns Ihre Zeichnung; wir bieten die vorgegebene Güte und, wo sinnvoll, eine Alternative an.',
    cta_btn: 'Angebot anfordern →'
  },
  es: {
    title: '¿S235 o S355? Cómo elegir la calidad de acero para piezas soldadas',
    meta: 'La diferencia entre S235 y S355: límite elástico, precio, peso, soldabilidad, precalentamiento, fatiga y galvanizado. Cuándo el S355 ahorra de verdad y cuándo no.',
    og: '¿S235 o S355? Elegir la calidad de acero',
    tag: 'Materiales · Diseño',
    h1: '¿S235 o S355? Cómo elegir la calidad de acero para piezas soldadas',
    crumb: 'S235 o S355',
    read: '7 min de lectura',
    body: `
<p>Una pregunta frecuente de los compradores: «El plano indica S235. ¿Sería mejor S355?». O al revés: «¿Podemos bajar el coste usando S235 en lugar de S355?». La respuesta depende de qué condiciona el dimensionamiento de la pieza. Un acero más resistente no da automáticamente una pieza mejor.</p>
<h2>La diferencia básica: el límite elástico</h2>
<p>Según EN 10025-2, el número del nombre es el límite elástico mínimo (MPa) hasta 16 mm de espesor. Las antiguas designaciones St37 (≈ S235) y St52 (≈ S355) siguen muy extendidas.</p>
<table>
<thead><tr><th>Propiedad</th><th>S235JR</th><th>S355J2</th></tr></thead>
<tbody>
<tr><td>Límite elástico mín. (t ≤ 16 mm)</td><td>235 MPa</td><td>355 MPa</td></tr>
<tr><td>Resistencia a tracción (3–100 mm)</td><td>360–510 MPa</td><td>470–630 MPa</td></tr>
<tr><td>Ensayo de impacto</td><td>27 J a +20 °C</td><td>27 J a −20 °C</td></tr>
<tr><td>Carbono equivalente máx. CEV (t ≤ 30 mm)</td><td>0,35</td><td>0,45</td></tr>
<tr><td>Módulo de elasticidad</td><td>210 GPa</td><td>210 GPa</td></tr>
</tbody>
</table>
<p>El límite elástico baja al aumentar el espesor; una chapa S355 de más de 40 mm, por ejemplo, queda por debajo de 355 MPa. Las piezas gruesas deben calcularse con el escalón de espesor correcto.</p>
<h2>Cuándo el S355 compensa de verdad</h2>
<ul>
<li><strong>La pieza está dimensionada por resistencia:</strong> si la tensión es el límite, se puede usar chapa más fina o un perfil más ligero. Así se reduce material, volumen de soldadura y peso de transporte (véase <a href="kaynakli-parcada-agirlik-azaltma-hafifletme.html">reducción de peso</a>).</li>
<li><strong>Temperaturas de servicio bajas:</strong> J2 garantiza energía de impacto a −20 °C, importante en equipos de exterior.</li>
<li><strong>La diferencia de precio por kg es pequeña:</strong> el S355 suele costar solo unos pocos puntos más que el S235; el ahorro de peso lo compensa fácilmente.</li>
</ul>
<h2>Cuándo el S355 no compensa</h2>
<ul>
<li><strong>Manda la rigidez:</strong> ambos aceros tienen el mismo módulo de elasticidad. Un bastidor limitado por flecha, vibración o pandeo no es más rígido con S355; si se reduce la sección, flecha más.</li>
<li><strong>Manda la fatiga:</strong> la resistencia a fatiga de los detalles soldados (clase FAT) es prácticamente independiente de la calidad del acero. En una unión con carga dinámica, el S355 por sí solo no alarga la vida (véase <a href="kaynakli-baglantilarda-yorulma-fat-sinifi.html">fatiga y clases FAT</a>).</li>
<li><strong>La sección ya está en el espesor mínimo:</strong> si las creces de soldadura, mecanizado o corrosión impiden una chapa más fina, la mayor resistencia no aporta nada.</li>
</ul>
<h2>Soldabilidad y precalentamiento</h2>
<p>S235 y S355 son aceros estructurales de buena soldabilidad y ambos admiten soldadura MAG con hilo macizo G3Si1 / G4Si1. Como el S355 tiene mayor carbono equivalente, la necesidad de precalentar aparece antes en secciones gruesas, con bajo aporte térmico y en uniones rígidas. Esto se refleja en la WPS y en el cálculo de costes (véase <a href="on-isitma-hesaplama.html">cálculo del precalentamiento</a>).</p>
<h2>Si se va a galvanizar, revise el silicio</h2>
<p>En el galvanizado en caliente, el silicio y el fósforo del acero influyen en el espesor del recubrimiento. Algunas coladas de S355 caen en el rango de silicio que produce capas gruesas y frágiles. Para piezas galvanizadas conviene pedir acero con composición apta para galvanizar (véase <a href="sicak-daldirma-galvaniz-kaynakli-parca.html">galvanizado en caliente</a>).</p>
<h2>Cambiar la calidad del plano</h2>
<p>Un proveedor nunca debe cambiar la calidad del acero por su cuenta. Incluso una calidad más resistente necesita aprobación, porque afecta al cálculo, a los procedimientos de soldadura y a los documentos. Lo correcto es ofrecer la sustitución como opción aparte en la oferta y obtener la aprobación escrita del cliente. En todos los casos el material debe ser trazable con un <a href="malzeme-sertifikasi-en-10204-3-1.html">certificado EN 10204 3.1</a>.</p>
<h2>Guía rápida de decisión</h2>
<ul>
<li>Carga estática, manda la resistencia, el peso importa: <strong>S355</strong></li>
<li>Manda la rigidez o la flecha, espesor mínimo alcanzado: <strong>S235</strong> suele bastar</li>
<li>Uso exterior, baja temperatura: <strong>S355J2</strong> o una calidad más tenaz (véase <a href="s355jr-s355j2-s355k2-s355nl-farki.html">calidades S355</a>)</li>
<li>Carga dinámica: primero mejorar el detalle de soldadura, luego elegir la calidad</li>
</ul>
<div class="callout"><p><strong>En ArmaWeld:</strong> ofertamos con la calidad del plano y, cuando tiene sentido, ofrecemos una calidad alternativa como opción aparte con la diferencia de peso y precio. Trazamos el material con certificado 3.1 y número de colada. <a href="../cizime-gore-imalat.html">Fabricación según plano →</a></p></div>
`,
    faq: [
      ['¿Cuál es la diferencia principal entre S235 y S355?', 'El límite elástico mínimo: 235 MPa para S235 y 355 MPa para S355 hasta 16 mm. El módulo de elasticidad es el mismo.'],
      ['¿Qué son St37 y St52?', 'Designaciones antiguas; St37 equivale aproximadamente a S235 y St52 a S355.'],
      ['¿El S355 hace la pieza más rígida?', 'No. La rigidez depende del módulo de elasticidad y de la sección; el módulo es igual en ambos aceros.'],
      ['¿El S355 necesita precalentamiento?', 'En chapa fina normalmente no; en uniones gruesas y rígidas se necesita antes que con S235. Lo define la WPS.'],
      ['¿Puede un proveedor usar S355 en lugar de S235?', 'Solo con aprobación escrita del cliente. Un cambio de calidad afecta al cálculo y a los documentos.']
    ],
    cta_h3: 'Elijamos juntos la calidad de acero adecuada para su pieza',
    cta_p: 'Envíenos su plano; ofertaremos la calidad indicada y, si conviene, una alternativa.',
    cta_btn: 'Solicitar oferta →'
  },
  fr: {
    title: 'S235 ou S355 ? Choisir la nuance d\'acier pour les pièces soudées',
    meta: 'La différence entre S235 et S355 : limite d\'élasticité, prix, poids, soudabilité, préchauffage, fatigue et galvanisation. Quand le S355 fait vraiment économiser, et quand non.',
    og: 'S235 ou S355 ? Choisir la nuance d\'acier',
    tag: 'Matériaux · Conception',
    h1: 'S235 ou S355 ? Choisir la nuance d\'acier pour les pièces soudées',
    crumb: 'S235 ou S355',
    read: '7 min de lecture',
    body: `
<p>Une question fréquente des acheteurs : « Le plan indique S235. Le S355 serait-il meilleur ? » Ou l'inverse : « Peut-on réduire le coût avec du S235 au lieu du S355 ? » La réponse dépend de ce qui dimensionne la pièce. Un acier plus résistant ne donne pas automatiquement une meilleure pièce.</p>
<h2>La différence de base : la limite d'élasticité</h2>
<p>Selon l'EN 10025-2, le nombre dans la désignation est la limite d'élasticité minimale (MPa) jusqu'à 16 mm d'épaisseur. Les anciennes désignations St37 (≈ S235) et St52 (≈ S355) restent courantes.</p>
<table>
<thead><tr><th>Propriété</th><th>S235JR</th><th>S355J2</th></tr></thead>
<tbody>
<tr><td>Limite d'élasticité min. (t ≤ 16 mm)</td><td>235 MPa</td><td>355 MPa</td></tr>
<tr><td>Résistance à la traction (3–100 mm)</td><td>360–510 MPa</td><td>470–630 MPa</td></tr>
<tr><td>Essai de résilience</td><td>27 J à +20 °C</td><td>27 J à −20 °C</td></tr>
<tr><td>Carbone équivalent max. CEV (t ≤ 30 mm)</td><td>0,35</td><td>0,45</td></tr>
<tr><td>Module d'élasticité</td><td>210 GPa</td><td>210 GPa</td></tr>
</tbody>
</table>
<p>La limite d'élasticité baisse quand l'épaisseur augmente ; une tôle S355 de plus de 40 mm, par exemple, est sous 355 MPa. Les pièces épaisses doivent être calculées avec la bonne tranche d'épaisseur.</p>
<h2>Quand le S355 est vraiment rentable</h2>
<ul>
<li><strong>La pièce est dimensionnée en résistance :</strong> si la contrainte est la limite, on peut utiliser une tôle plus fine ou un profilé plus léger. Cela réduit la matière, le volume de soudure et le poids transporté (voir <a href="kaynakli-parcada-agirlik-azaltma-hafifletme.html">allègement</a>).</li>
<li><strong>Basses températures de service :</strong> la nuance J2 garantit la résilience à −20 °C, important pour les équipements extérieurs.</li>
<li><strong>L'écart de prix au kg est faible :</strong> le S355 ne coûte souvent que quelques pour cent de plus que le S235 ; le gain de poids compense facilement.</li>
</ul>
<h2>Quand le S355 n'est pas rentable</h2>
<ul>
<li><strong>La rigidité dimensionne :</strong> les deux aciers ont le même module d'élasticité. Un châssis limité par la flèche, les vibrations ou le flambement n'est pas plus rigide en S355 ; si la section diminue, il fléchit davantage.</li>
<li><strong>La fatigue dimensionne :</strong> la résistance à la fatigue des détails soudés (classe FAT) est pratiquement indépendante de la nuance. Dans un assemblage sous charge dynamique, le S355 seul n'allonge pas la durée de vie (voir <a href="kaynakli-baglantilarda-yorulma-fat-sinifi.html">fatigue et classes FAT</a>).</li>
<li><strong>La section est déjà à l'épaisseur minimale :</strong> si les surépaisseurs de soudage, d'usinage ou de corrosion empêchent une tôle plus fine, la résistance supérieure n'apporte rien.</li>
</ul>
<h2>Soudabilité et préchauffage</h2>
<p>Le S235 et le S355 sont des aciers de construction facilement soudables, tous deux adaptés au soudage MAG avec fil plein G3Si1 / G4Si1. Le S355 ayant un carbone équivalent plus élevé, le préchauffage devient nécessaire plus tôt dans les sections épaisses, à faible énergie de soudage et dans les assemblages bridés. Cela figure dans le DMOS et dans le chiffrage (voir <a href="on-isitma-hesaplama.html">calcul du préchauffage</a>).</p>
<h2>En cas de galvanisation, vérifier le silicium</h2>
<p>En galvanisation à chaud, la teneur en silicium et en phosphore influe sur l'épaisseur du revêtement. Certaines coulées de S355 tombent dans la plage de silicium qui donne des couches épaisses et fragiles. Pour les pièces galvanisées, commandez un acier de composition adaptée à la galvanisation (voir <a href="sicak-daldirma-galvaniz-kaynakli-parca.html">galvanisation à chaud</a>).</p>
<h2>Modifier la nuance du plan</h2>
<p>Un fournisseur ne doit jamais changer la nuance d'acier de lui-même. Même une nuance plus résistante doit être validée, car elle touche les calculs, les modes opératoires de soudage et les documents. La bonne méthode : proposer la substitution comme option distincte dans le devis et obtenir l'accord écrit du client. Dans tous les cas, la matière doit être traçable avec un <a href="malzeme-sertifikasi-en-10204-3-1.html">certificat EN 10204 3.1</a>.</p>
<h2>Guide de décision rapide</h2>
<ul>
<li>Charge statique, dimensionnement en résistance, poids important : <strong>S355</strong></li>
<li>Rigidité ou flèche déterminante, épaisseur minimale atteinte : <strong>S235</strong> suffit généralement</li>
<li>Usage extérieur, basse température : <strong>S355J2</strong> ou plus tenace (voir <a href="s355jr-s355j2-s355k2-s355nl-farki.html">nuances S355</a>)</li>
<li>Charge dynamique : améliorer d'abord le détail soudé, puis choisir la nuance</li>
</ul>
<div class="callout"><p><strong>Chez ArmaWeld :</strong> nous chiffrons avec la nuance du plan et, quand c'est pertinent, proposons une nuance alternative en option distincte avec l'écart de poids et de prix. La matière est tracée par certificat 3.1 et numéro de coulée. <a href="../cizime-gore-imalat.html">Fabrication sur plan →</a></p></div>
`,
    faq: [
      ['Quelle est la différence principale entre S235 et S355 ?', 'La limite d\'élasticité minimale : 235 MPa pour le S235 et 355 MPa pour le S355 jusqu\'à 16 mm. Le module d\'élasticité est identique.'],
      ['Que signifient St37 et St52 ?', 'Ce sont d\'anciennes désignations ; St37 correspond à peu près au S235 et St52 au S355.'],
      ['Le S355 rend-il la pièce plus rigide ?', 'Non. La rigidité dépend du module d\'élasticité et de la section ; le module est le même pour les deux aciers.'],
      ['Le S355 nécessite-t-il un préchauffage ?', 'En tôle fine généralement non ; dans les assemblages épais et bridés, plus tôt qu\'avec le S235. Le DMOS le définit.'],
      ['Un fournisseur peut-il utiliser du S355 au lieu du S235 ?', 'Seulement avec l\'accord écrit du client. Un changement de nuance touche les calculs et les documents.']
    ],
    cta_h3: 'Choisissons ensemble la bonne nuance d\'acier pour votre pièce',
    cta_p: 'Envoyez votre plan ; nous chiffrons la nuance demandée et, si utile, une alternative.',
    cta_btn: 'Demander un devis →'
  },
  it: {
    title: 'S235 o S355? Come scegliere la qualità di acciaio per i pezzi saldati',
    meta: 'La differenza tra S235 e S355: snervamento, prezzo, peso, saldabilità, preriscaldo, fatica e zincatura. Quando l\'S355 fa davvero risparmiare e quando no.',
    og: 'S235 o S355? Scegliere la qualità di acciaio',
    tag: 'Materiali · Progettazione',
    h1: 'S235 o S355? Come scegliere la qualità di acciaio per i pezzi saldati',
    crumb: 'S235 o S355',
    read: '7 min di lettura',
    body: `
<p>Una domanda frequente dei buyer: «A disegno c'è S235. Sarebbe meglio S355?». Oppure il contrario: «Possiamo ridurre il costo usando S235 invece di S355?». La risposta dipende da cosa governa il dimensionamento del pezzo. Un acciaio più resistente non significa automaticamente un pezzo migliore.</p>
<h2>La differenza di base: lo snervamento</h2>
<p>Secondo la EN 10025-2 il numero nella designazione è il carico di snervamento minimo (MPa) fino a 16 mm di spessore. Le vecchie designazioni St37 (≈ S235) e St52 (≈ S355) sono ancora molto usate.</p>
<table>
<thead><tr><th>Proprietà</th><th>S235JR</th><th>S355J2</th></tr></thead>
<tbody>
<tr><td>Snervamento min. (t ≤ 16 mm)</td><td>235 MPa</td><td>355 MPa</td></tr>
<tr><td>Resistenza a trazione (3–100 mm)</td><td>360–510 MPa</td><td>470–630 MPa</td></tr>
<tr><td>Prova di resilienza</td><td>27 J a +20 °C</td><td>27 J a −20 °C</td></tr>
<tr><td>Carbonio equivalente max. CEV (t ≤ 30 mm)</td><td>0,35</td><td>0,45</td></tr>
<tr><td>Modulo di elasticità</td><td>210 GPa</td><td>210 GPa</td></tr>
</tbody>
</table>
<p>Lo snervamento cala all'aumentare dello spessore; una lamiera S355 oltre 40 mm, per esempio, è sotto 355 MPa. I pezzi spessi vanno calcolati con la classe di spessore corretta.</p>
<h2>Quando l'S355 conviene davvero</h2>
<ul>
<li><strong>Il pezzo è dimensionato a resistenza:</strong> se il limite è la tensione, si può usare una lamiera più sottile o un profilo più leggero. Si riducono materiale, volume di saldatura e peso da trasportare (vedi <a href="kaynakli-parcada-agirlik-azaltma-hafifletme.html">alleggerimento</a>).</li>
<li><strong>Basse temperature di esercizio:</strong> la J2 garantisce la resilienza a −20 °C, importante per le attrezzature all'aperto.</li>
<li><strong>La differenza di prezzo al kg è piccola:</strong> l'S355 costa spesso solo pochi punti percentuali in più dell'S235; il risparmio di peso lo compensa facilmente.</li>
</ul>
<h2>Quando l'S355 non conviene</h2>
<ul>
<li><strong>Governa la rigidezza:</strong> i due acciai hanno lo stesso modulo di elasticità. Un telaio limitato da freccia, vibrazioni o instabilità non diventa più rigido con l'S355; se la sezione si riduce, si inflette di più.</li>
<li><strong>Governa la fatica:</strong> la resistenza a fatica dei dettagli saldati (classe FAT) è praticamente indipendente dalla qualità dell'acciaio. In un giunto con carico dinamico l'S355 da solo non allunga la vita (vedi <a href="kaynakli-baglantilarda-yorulma-fat-sinifi.html">fatica e classi FAT</a>).</li>
<li><strong>La sezione è già allo spessore minimo:</strong> se sovrametalli di saldatura, lavorazione o corrosione impediscono una lamiera più sottile, la resistenza maggiore non porta nulla.</li>
</ul>
<h2>Saldabilità e preriscaldo</h2>
<p>S235 e S355 sono acciai da costruzione ben saldabili ed entrambi adatti alla saldatura MAG con filo pieno G3Si1 / G4Si1. Poiché l'S355 ha un carbonio equivalente più alto, il preriscaldo diventa necessario prima nelle sezioni spesse, con basso apporto termico e nei giunti vincolati. Se ne tiene conto nella WPS e nel preventivo (vedi <a href="on-isitma-hesaplama.html">calcolo del preriscaldo</a>).</p>
<h2>Se il pezzo va zincato, controllare il silicio</h2>
<p>Nella zincatura a caldo il contenuto di silicio e fosforo influisce sullo spessore del rivestimento. Alcune colate di S355 ricadono nell'intervallo di silicio che dà strati spessi e fragili. Per i pezzi zincati conviene ordinare acciaio con composizione adatta alla zincatura (vedi <a href="sicak-daldirma-galvaniz-kaynakli-parca.html">zincatura a caldo</a>).</p>
<h2>Cambiare la qualità a disegno</h2>
<p>Un fornitore non deve mai cambiare la qualità dell'acciaio di propria iniziativa. Anche una qualità più resistente richiede approvazione, perché incide su calcoli, procedimenti di saldatura e documenti. La strada giusta è proporre la sostituzione come opzione separata nell'offerta e ottenere l'approvazione scritta del cliente. In ogni caso il materiale deve essere tracciabile con un <a href="malzeme-sertifikasi-en-10204-3-1.html">certificato EN 10204 3.1</a>.</p>
<h2>Guida rapida alla scelta</h2>
<ul>
<li>Carico statico, governa la resistenza, il peso conta: <strong>S355</strong></li>
<li>Governa la rigidezza o la freccia, spessore minimo raggiunto: di solito basta <strong>S235</strong></li>
<li>Uso esterno, bassa temperatura: <strong>S355J2</strong> o qualità più tenace (vedi <a href="s355jr-s355j2-s355k2-s355nl-farki.html">qualità S355</a>)</li>
<li>Carico dinamico: prima migliorare il dettaglio saldato, poi scegliere la qualità</li>
</ul>
<div class="callout"><p><strong>In ArmaWeld:</strong> quotiamo con la qualità a disegno e, quando ha senso, proponiamo una qualità alternativa come opzione separata con la differenza di peso e prezzo. Tracciamo il materiale con certificato 3.1 e numero di colata. <a href="../cizime-gore-imalat.html">Produzione su disegno →</a></p></div>
`,
    faq: [
      ['Qual è la differenza principale tra S235 e S355?', 'Lo snervamento minimo: 235 MPa per S235 e 355 MPa per S355 fino a 16 mm. Il modulo di elasticità è lo stesso.'],
      ['Cosa sono St37 e St52?', 'Vecchie designazioni; St37 corrisponde circa a S235 e St52 a S355.'],
      ['L\'S355 rende il pezzo più rigido?', 'No. La rigidezza dipende dal modulo di elasticità e dalla sezione; il modulo è uguale nei due acciai.'],
      ['L\'S355 richiede preriscaldo?', 'Su lamiera sottile di solito no; in giunti spessi e vincolati serve prima che con l\'S235. Lo stabilisce la WPS.'],
      ['Un fornitore può usare S355 al posto di S235?', 'Solo con approvazione scritta del cliente. Un cambio di qualità incide su calcoli e documenti.']
    ],
    cta_h3: 'Scegliamo insieme la qualità di acciaio giusta per il vostro pezzo',
    cta_p: 'Inviateci il disegno; quotiamo la qualità indicata e, se utile, un\'alternativa.',
    cta_btn: 'Richiedi offerta →'
  },
  nl: {
    title: 'S235 of S355? De juiste staalsoort kiezen voor gelaste delen',
    meta: 'Het verschil tussen S235 en S355: vloeigrens, prijs, gewicht, lasbaarheid, voorwarmen, vermoeiing en verzinken. Wanneer S355 echt bespaart en wanneer niet.',
    og: 'S235 of S355? De juiste staalsoort kiezen',
    tag: 'Materialen · Ontwerp',
    h1: 'S235 of S355? De juiste staalsoort kiezen voor gelaste delen',
    crumb: 'S235 of S355',
    read: '7 min lezen',
    body: `
<p>Een vraag die inkopers vaak stellen: "Op de tekening staat S235. Is S355 beter?" Of andersom: "Kunnen we kosten besparen met S235 in plaats van S355?" Het antwoord hangt af van wat het ontwerp van het onderdeel bepaalt. Sterker staal levert niet vanzelf een beter onderdeel op.</p>
<h2>Het basisverschil: de vloeigrens</h2>
<p>Volgens EN 10025-2 is het getal in de naam de minimale vloeigrens (MPa) tot 16 mm dikte. De oude Duitse aanduidingen St37 (≈ S235) en St52 (≈ S355) worden nog veel gebruikt.</p>
<table>
<thead><tr><th>Eigenschap</th><th>S235JR</th><th>S355J2</th></tr></thead>
<tbody>
<tr><td>Min. vloeigrens (t ≤ 16 mm)</td><td>235 MPa</td><td>355 MPa</td></tr>
<tr><td>Treksterkte (3–100 mm)</td><td>360–510 MPa</td><td>470–630 MPa</td></tr>
<tr><td>Kerfslagproef</td><td>27 J bij +20 °C</td><td>27 J bij −20 °C</td></tr>
<tr><td>Max. koolstofequivalent CEV (t ≤ 30 mm)</td><td>0,35</td><td>0,45</td></tr>
<tr><td>Elasticiteitsmodulus</td><td>210 GPa</td><td>210 GPa</td></tr>
</tbody>
</table>
<p>De vloeigrens daalt bij grotere dikte; S355-plaat boven 40 mm ligt bijvoorbeeld onder 355 MPa. Dikke delen moeten met de juiste diktestap worden berekend.</p>
<h2>Wanneer S355 echt loont</h2>
<ul>
<li><strong>Het onderdeel is sterktebepaald:</strong> als de spanning de grens is, kan dunnere plaat of een lichter profiel worden gebruikt. Dat bespaart materiaal, lasvolume en vrachtgewicht (zie <a href="kaynakli-parcada-agirlik-azaltma-hafifletme.html">gewichtsreductie</a>).</li>
<li><strong>Lage gebruikstemperaturen:</strong> J2 garandeert de kerfslagwaarde bij −20 °C, belangrijk voor apparatuur buiten.</li>
<li><strong>Het prijsverschil per kg is klein:</strong> S355 is vaak maar enkele procenten duurder dan S235; de gewichtsbesparing compenseert dat makkelijk.</li>
</ul>
<h2>Wanneer S355 niet loont</h2>
<ul>
<li><strong>Stijfheid is bepalend:</strong> beide staalsoorten hebben dezelfde elasticiteitsmodulus. Een frame dat begrensd wordt door doorbuiging, trilling of knik wordt met S355 niet stijver; bij een kleinere doorsnede buigt het meer door.</li>
<li><strong>Vermoeiing is bepalend:</strong> de vermoeiingssterkte van gelaste details (FAT-klasse) is vrijwel onafhankelijk van de staalsoort. In een dynamisch belaste verbinding verlengt S355 alleen de levensduur niet (zie <a href="kaynakli-baglantilarda-yorulma-fat-sinifi.html">vermoeiing en FAT-klassen</a>).</li>
<li><strong>De doorsnede is al minimaal:</strong> als las-, bewerkings- of corrosietoeslag een dunnere plaat verhindert, levert een hogere sterkte niets op.</li>
</ul>
<h2>Lasbaarheid en voorwarmen</h2>
<p>S235 en S355 zijn goed lasbare constructiestalen en beide geschikt voor MAG-lassen met G3Si1 / G4Si1 massieve draad. Omdat S355 een hoger koolstofequivalent heeft, is voorwarmen eerder nodig bij dikke doorsneden, lage warmte-inbreng en starre verbindingen. Dat wordt meegenomen in de WPS en de kostprijs (zie <a href="on-isitma-hesaplama.html">voorwarmberekening</a>).</p>
<h2>Bij verzinken: let op silicium</h2>
<p>Bij thermisch verzinken bepalen silicium- en fosforgehalte mede de laagdikte. Sommige S355-charges vallen in het siliciumgebied dat dikke, brosse lagen geeft. Bestel voor verzinkte delen staal met een samenstelling die geschikt is voor verzinken (zie <a href="sicak-daldirma-galvaniz-kaynakli-parca.html">thermisch verzinken</a>).</p>
<h2>De staalsoort op de tekening wijzigen</h2>
<p>Een leverancier mag de staalsoort nooit op eigen houtje wijzigen. Ook een sterkere soort vraagt goedkeuring, omdat berekening, lasmethoden en documenten erdoor veranderen. De juiste weg is de vervanging als aparte optie in de offerte aan te bieden en schriftelijke goedkeuring van de klant te krijgen. In alle gevallen moet het materiaal traceerbaar zijn met een <a href="malzeme-sertifikasi-en-10204-3-1.html">EN 10204 3.1-certificaat</a>.</p>
<h2>Korte beslishulp</h2>
<ul>
<li>Statische belasting, sterktebepaald, gewicht telt: <strong>S355</strong></li>
<li>Stijfheid of doorbuiging bepalend, minimale dikte bereikt: <strong>S235</strong> volstaat meestal</li>
<li>Buitengebruik, lage temperatuur: <strong>S355J2</strong> of taaier (zie <a href="s355jr-s355j2-s355k2-s355nl-farki.html">S355-kwaliteiten</a>)</li>
<li>Dynamische belasting: eerst het lasdetail verbeteren, dan de soort kiezen</li>
</ul>
<div class="callout"><p><strong>Bij ArmaWeld:</strong> we offreren met de staalsoort van de tekening en bieden, waar het zinvol is, een alternatieve soort als aparte optie aan met het gewichts- en prijsverschil. Materiaal traceren we met 3.1-certificaat en chargenummer. <a href="../cizime-gore-imalat.html">Productie volgens tekening →</a></p></div>
`,
    faq: [
      ['Wat is het belangrijkste verschil tussen S235 en S355?', 'De minimale vloeigrens: 235 MPa voor S235 en 355 MPa voor S355 tot 16 mm. De elasticiteitsmodulus is gelijk.'],
      ['Wat zijn St37 en St52?', 'Oude aanduidingen; St37 komt ongeveer overeen met S235 en St52 met S355.'],
      ['Wordt een onderdeel stijver met S355?', 'Nee. Stijfheid hangt af van de elasticiteitsmodulus en de doorsnede; de modulus is voor beide gelijk.'],
      ['Moet S355 worden voorgewarmd?', 'Bij dunne plaat meestal niet; bij dikke, starre verbindingen eerder dan bij S235. De WPS legt het vast.'],
      ['Mag een leverancier S355 gebruiken in plaats van S235?', 'Alleen met schriftelijke goedkeuring van de klant. Een andere soort raakt berekening en documenten.']
    ],
    cta_h3: 'Laten we samen de juiste staalsoort voor uw onderdeel kiezen',
    cta_p: 'Stuur uw tekening; we offreren de voorgeschreven soort en, waar zinvol, een alternatief.',
    cta_btn: 'Offerte aanvragen →'
  },
  no: {
    title: 'S235 eller S355? Valg av stålkvalitet for sveiste deler',
    meta: 'Forskjellen mellom S235 og S355: flytegrense, pris, vekt, sveisbarhet, forvarming, utmatting og galvanisering. Når S355 faktisk sparer penger, og når det ikke gjør det.',
    og: 'S235 eller S355? Valg av stålkvalitet',
    tag: 'Materialer · Konstruksjon',
    h1: 'S235 eller S355? Valg av stålkvalitet for sveiste deler',
    crumb: 'S235 eller S355',
    read: '7 min lesing',
    body: `
<p>Et spørsmål innkjøpere ofte stiller: «Tegningen sier S235. Ville S355 vært bedre?» Eller omvendt: «Kan vi redusere kostnaden med S235 i stedet for S355?» Svaret avhenger av hva som styrer dimensjoneringen av delen. Et sterkere stål gir ikke automatisk en bedre del.</p>
<h2>Grunnforskjellen: flytegrensen</h2>
<p>Etter EN 10025-2 er tallet i navnet minste flytegrense (MPa) for tykkelser opp til 16 mm. De gamle tyske betegnelsene St37 (≈ S235) og St52 (≈ S355) brukes fortsatt mye.</p>
<table>
<thead><tr><th>Egenskap</th><th>S235JR</th><th>S355J2</th></tr></thead>
<tbody>
<tr><td>Min. flytegrense (t ≤ 16 mm)</td><td>235 MPa</td><td>355 MPa</td></tr>
<tr><td>Strekkfasthet (3–100 mm)</td><td>360–510 MPa</td><td>470–630 MPa</td></tr>
<tr><td>Slagseighetsprøving</td><td>27 J ved +20 °C</td><td>27 J ved −20 °C</td></tr>
<tr><td>Maks. karbonekvivalent CEV (t ≤ 30 mm)</td><td>0,35</td><td>0,45</td></tr>
<tr><td>Elastisitetsmodul</td><td>210 GPa</td><td>210 GPa</td></tr>
</tbody>
</table>
<p>Flytegrensen synker med økende tykkelse; S355-plate over 40 mm ligger for eksempel under 355 MPa. Tykke deler må beregnes med riktig tykkelsestrinn.</p>
<h2>Når S355 virkelig lønner seg</h2>
<ul>
<li><strong>Delen er styrkedimensjonert:</strong> er spenningen grensen, kan tynnere plate eller lettere profil brukes. Det reduserer materiale, sveisevolum og fraktvekt (se <a href="kaynakli-parcada-agirlik-azaltma-hafifletme.html">vektreduksjon</a>).</li>
<li><strong>Lave brukstemperaturer:</strong> J2 garanterer slagseighet ved −20 °C, viktig for utstyr som står ute.</li>
<li><strong>Prisforskjellen per kg er liten:</strong> S355 koster ofte bare noen få prosent mer enn S235; vektbesparelsen veier lett opp for det.</li>
</ul>
<h2>Når S355 ikke lønner seg</h2>
<ul>
<li><strong>Stivhet er styrende:</strong> begge stålene har samme elastisitetsmodul. En ramme som begrenses av nedbøyning, vibrasjon eller knekking blir ikke stivere med S355; med mindre tverrsnitt bøyer den mer.</li>
<li><strong>Utmatting er styrende:</strong> utmattingsfastheten til sveiste detaljer (FAT-klasse) er praktisk talt uavhengig av stålkvalitet. I en dynamisk belastet forbindelse forlenger ikke S355 alene levetiden (se <a href="kaynakli-baglantilarda-yorulma-fat-sinifi.html">utmatting og FAT-klasser</a>).</li>
<li><strong>Tverrsnittet er allerede på minste tykkelse:</strong> hindrer sveise-, maskinerings- eller korrosjonstillegg en tynnere plate, gir høyere styrke ingenting.</li>
</ul>
<h2>Sveisbarhet og forvarming</h2>
<p>S235 og S355 er lett sveisbare konstruksjonsstål, og begge egner seg for MAG-sveising med G3Si1 / G4Si1 massiv tråd. Fordi S355 har høyere karbonekvivalent, kommer behovet for forvarming tidligere i tykke tverrsnitt, ved lav varmetilførsel og i stive forbindelser. Dette tas med i WPS og i kalkylen (se <a href="on-isitma-hesaplama.html">beregning av forvarming</a>).</p>
<h2>Skal delen galvaniseres, sjekk silisium</h2>
<p>Ved varmforsinking påvirker stålets silisium- og fosforinnhold beleggtykkelsen. Noen S355-charger havner i silisiumområdet som gir tykke, sprø belegg. For galvaniserte deler bør man bestille stål med sammensetning egnet for forsinking (se <a href="sicak-daldirma-galvaniz-kaynakli-parca.html">varmforsinking</a>).</p>
<h2>Endre kvaliteten på tegningen</h2>
<p>En leverandør skal aldri endre stålkvaliteten på egen hånd. Selv en sterkere kvalitet krever godkjenning, fordi den påvirker beregninger, sveiseprosedyrer og dokumenter. Riktig fremgangsmåte er å tilby erstatningen som et eget alternativ i tilbudet og få kundens skriftlige godkjenning. Materialet må uansett være sporbart med et <a href="malzeme-sertifikasi-en-10204-3-1.html">EN 10204 3.1-sertifikat</a>.</p>
<h2>Kort beslutningsguide</h2>
<ul>
<li>Statisk last, styrkedimensjonert, vekt er viktig: <strong>S355</strong></li>
<li>Stivhet eller nedbøyning styrer, minste tykkelse nådd: <strong>S235</strong> holder som regel</li>
<li>Utendørs bruk, lav temperatur: <strong>S355J2</strong> eller seigere (se <a href="s355jr-s355j2-s355k2-s355nl-farki.html">S355-kvaliteter</a>)</li>
<li>Dynamisk last: forbedre sveisedetaljen først, velg kvalitet etterpå</li>
</ul>
<div class="callout"><p><strong>Hos ArmaWeld:</strong> vi gir tilbud med kvaliteten på tegningen og tilbyr, der det gir mening, en alternativ kvalitet som eget alternativ med vekt- og prisforskjell. Materialet spores med 3.1-sertifikat og chargenummer. <a href="../cizime-gore-imalat.html">Produksjon etter tegning →</a></p></div>
`,
    faq: [
      ['Hva er hovedforskjellen mellom S235 og S355?', 'Minste flytegrense: 235 MPa for S235 og 355 MPa for S355 opp til 16 mm. Elastisitetsmodulen er den samme.'],
      ['Hva er St37 og St52?', 'Gamle betegnelser; St37 tilsvarer omtrent S235 og St52 omtrent S355.'],
      ['Blir en del stivere med S355?', 'Nei. Stivhet avhenger av elastisitetsmodul og tverrsnitt; modulen er den samme for begge.'],
      ['Må S355 forvarmes?', 'I tynn plate vanligvis ikke; i tykke, stive forbindelser tidligere enn S235. WPS fastsetter det.'],
      ['Kan en leverandør bruke S355 i stedet for S235?', 'Bare med kundens skriftlige godkjenning. Kvalitetsbytte påvirker beregninger og dokumenter.']
    ],
    cta_h3: 'La oss velge riktig stålkvalitet for delen din sammen',
    cta_p: 'Send tegningen; vi gir tilbud på angitt kvalitet og, der det passer, et alternativ.',
    cta_btn: 'Be om tilbud →'
  }
};
