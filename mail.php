<?php
/**
 * ArmaWeld — Form Mailer (PHPMailer + Hostinger SMTP)
 * JSON body alır, HTML e-posta gönderir (dosya ekleriyle birlikte)
 */

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: https://armaweld.com');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// ── PHPMailer (Hostinger'da varsayılan olarak yüklü) ─────────
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

// Hostinger shared hosting'de PHPMailer genellikle bu yollarda bulunur
$pmPaths = [
    __DIR__ . '/phpmailer/src/PHPMailer.php',
    '/usr/share/php/phpmailer/src/PHPMailer.php',
];
$pmFound = false;
foreach ($pmPaths as $p) {
    if (file_exists($p)) {
        require $p;
        require str_replace('PHPMailer.php', 'SMTP.php', $p);
        require str_replace('PHPMailer.php', 'Exception.php', $p);
        $pmFound = true;
        break;
    }
}

if (!$pmFound) {
    // PHPMailer bulunamazsa eski mail() yöntemine düş
    require_once __DIR__ . '/mail_fallback.php';
    exit;
}

// ── İstek gövdesi ────────────────────────────────────────────
$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Gecersiz JSON']);
    exit;
}

$form = $data['form'] ?? [];
$files = $data['files'] ?? [];
$lang = is_string($data['lang'] ?? null) ? $data['lang'] : 'tr';

// Honeypot
if (!empty($form['botcheck'])) {
    echo json_encode(['success' => true]);
    exit;
}

// ── Etiketler ────────────────────────────────────────────────
$LABELS = [
    'svc' => 'Hizmet',
    'name' => 'Ad Soyad',
    'company' => 'Firma',
    'email' => 'E-Posta',
    'tel' => 'Telefon',
    'role' => 'Rol',
    'loc' => 'Lokasyon',
    'qty' => 'Adet',
    'weight' => 'Agirlik (kg)',
    'mat' => 'Malzeme',
    'deadline' => 'Termin',
    'budget' => 'Butce',
    'source' => 'Bizi nereden buldu',
    'desc' => 'Aciklama',
];

$SVC = [
    'imalat' => 'Kaynakli Imalat',
    'yapisal' => 'Yapisal Celik',
    'kap' => 'Basinçli Kap',
    'montaj' => 'Saha Montaj',
    'ndt' => 'NDT / Muayene',
    'diger' => 'Diger',
];

$SKIP = ['botcheck', 'access_key', 'subject', 'from_name', 'redirect'];

// ── HTML e-posta gövdesi ─────────────────────────────────────
$rows = '';
foreach ($form as $key => $val) {
    if (!$val || in_array($key, $SKIP))
        continue;
    $label = $LABELS[$key] ?? $key;
    if ($key === 'svc')
        $val = $SVC[$val] ?? $val;
    $rows .= '<tr>
      <td style="padding:10px 14px;background:#f6f6f6;border-bottom:1px solid #e6e6e6;font-family:monospace;font-size:11px;text-transform:uppercase;color:#666;width:200px;vertical-align:top;">'
        . htmlspecialchars($label, ENT_QUOTES, 'UTF-8') . '</td>
      <td style="padding:10px 14px;border-bottom:1px solid #e6e6e6;color:#111;white-space:pre-wrap;">'
        . htmlspecialchars($val, ENT_QUOTES, 'UTF-8') . '</td>
    </tr>';
}

if (count($files) > 0) {
    $items = '';
    foreach ($files as $f) {
        $nm = htmlspecialchars($f['name'] ?? 'dosya', ENT_QUOTES, 'UTF-8');
        $items .= '<li style="margin:4px 0;font-family:monospace;">' . $nm . '</li>';
    }
    $rows .= '<tr>
      <td style="padding:10px 14px;background:#f6f6f6;border-bottom:1px solid #e6e6e6;font-family:monospace;font-size:11px;text-transform:uppercase;color:#666;width:200px;vertical-align:top;">Ekli Dosyalar (' . count($files) . ')</td>
      <td style="padding:10px 14px;border-bottom:1px solid #e6e6e6;color:#111;">
        <ul style="margin:0;padding-left:18px;">' . $items . '</ul>
        <div style="margin-top:6px;font-size:11px;color:#888;">Dosyalar bu e-postanin ekleridir.</div>
      </td>
    </tr>';
}

$htmlBody = '<!doctype html>
<html lang="tr">
<head><meta charset="utf-8"><title>ArmaWeld - Teklif</title></head>
<body style="margin:0;padding:24px;background:#f0f0f0;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Helvetica,Arial,sans-serif;">
  <div style="max-width:680px;margin:0 auto;background:#fff;border:1px solid #ddd;">
    <div style="padding:24px;border-bottom:2px solid #e85d04;">
      <div style="font-family:monospace;font-size:11px;color:#666;letter-spacing:.2em;text-transform:uppercase;">ArmaWeld - RFQ</div>
      <h1 style="margin:6px 0 0;font-size:22px;color:#111;">Yeni Teklif Talebi</h1>
    </div>
    <table style="width:100%;border-collapse:collapse;">' . $rows . '</table>
    <div style="padding:16px 24px;background:#fafafa;font-size:11px;color:#888;font-family:monospace;">
      Bu mesaj armaweld.com iletisim formundan otomatik gonderildi.
    </div>
  </div>
</body>
</html>';

// ── SMTP Ayarları (config/mail.config.php — git dışı) ─────────
// Ayar dosyası yoksa ya da eksikse sunucunun kendi posta servisi (mail()) kullanılır:
// yayın sırasında dosya silinse bile teklif talebi kaybolmasın.
// Ayar dosyası önce site klasörünün dışında aranır; oradaki dosyayı yayın silemez.
$configPath = dirname(__DIR__) . '/mail.config.php';
if (!is_file($configPath)) $configPath = __DIR__ . '/config/mail.config.php';
$cfg = is_file($configPath) ? require $configPath : [];
if (!is_array($cfg)) $cfg = [];
$SMTP_USER = $cfg['smtp_user'] ?? '';
$SMTP_PASS = $cfg['smtp_pass'] ?? '';
$USE_SMTP  = $SMTP_USER && $SMTP_PASS && $SMTP_PASS !== 'BURAYA_SIFRE';
// mail() zarfı her zaman sunucu adresiyle çıkar. Gönderen armaweld.com yazılırsa DMARC
// tutmaz ve talep spam klasörüne düşer; bu yüzden sunucunun kendi adresi kullanılır.
$MAIL_TO   = $cfg['mail_to'] ?? ($SMTP_USER ?: 'info@armaweld.com');

$yeniMail = function (bool $smtp) use ($cfg, $SMTP_USER, $SMTP_PASS) {
    $from = $smtp ? ($cfg['mail_from'] ?? $SMTP_USER) : 'noreply@srv2231.main-hosting.eu';
    $m = new PHPMailer(true);
    if ($smtp) {
        $m->isSMTP();
        $m->Timeout = 15;
        $m->Host = $cfg['smtp_host'] ?? 'smtp.hostinger.com';
        $m->SMTPAuth = true;
        $m->Username = $SMTP_USER;
        $m->Password = $SMTP_PASS;
        $m->SMTPSecure = PHPMailer::ENCRYPTION_SMTPS;  // SSL port 465
        $m->Port = (int)($cfg['smtp_port'] ?? 465);
    } else {
        $m->isMail();
        $m->Sender = $from;
    }
    $m->CharSet = 'UTF-8';
    $m->setFrom($from, $smtp ? 'ArmaWeld' : 'ArmaWeld site formu');
    return $m;
};

// ── Müşteriye giden otomatik onay metinleri (sayfa dili) ─────
$AUTO = [
    'tr' => ['subject' => 'Teklif talebiniz alındı', 'title' => 'Talebiniz alındı', 'hello' => 'Sayın', 'body' => 'Teklif formunuz başarıyla iletildi. Proje mühendisimiz en geç <strong>48 saat</strong> içinde size dönüş yapacaktır.'],
    'en' => ['subject' => 'We have received your request for quotation', 'title' => 'Your request has been received', 'hello' => 'Dear', 'body' => 'Your request for quotation has reached us. Our project engineer will get back to you within <strong>48 hours</strong>.'],
    'de' => ['subject' => 'Ihre Angebotsanfrage ist eingegangen', 'title' => 'Ihre Anfrage ist eingegangen', 'hello' => 'Guten Tag', 'body' => 'Ihre Angebotsanfrage ist bei uns eingegangen. Unser Projektingenieur meldet sich innerhalb von <strong>48 Stunden</strong> bei Ihnen.'],
    'es' => ['subject' => 'Hemos recibido su solicitud de oferta', 'title' => 'Solicitud recibida', 'hello' => 'Hola', 'body' => 'Hemos recibido su solicitud de oferta. Nuestro ingeniero de proyectos le responderá en un plazo de <strong>48 horas</strong>.'],
    'fr' => ['subject' => 'Nous avons bien reçu votre demande de devis', 'title' => 'Votre demande a bien été reçue', 'hello' => 'Bonjour', 'body' => 'Votre demande de devis nous est bien parvenue. Notre ingénieur projet vous répondra sous <strong>48 heures</strong>.'],
    'it' => ['subject' => 'Abbiamo ricevuto la vostra richiesta di offerta', 'title' => 'Richiesta ricevuta', 'hello' => 'Buongiorno', 'body' => 'Abbiamo ricevuto la vostra richiesta di offerta. Il nostro ingegnere di progetto vi risponderà entro <strong>48 ore</strong>.'],
    'nl' => ['subject' => 'Wij hebben uw offerteaanvraag ontvangen', 'title' => 'Uw aanvraag is ontvangen', 'hello' => 'Beste', 'body' => 'Wij hebben uw offerteaanvraag ontvangen. Onze projectingenieur neemt binnen <strong>48 uur</strong> contact met u op.'],
    'no' => ['subject' => 'Vi har mottatt tilbudsforespørselen din', 'title' => 'Forespørselen er mottatt', 'hello' => 'Hei', 'body' => 'Vi har mottatt tilbudsforespørselen din. Prosjektingeniøren vår svarer innen <strong>48 timer</strong>.'],
];

// ── PHPMailer gönderimi ───────────────────────────────────────
$nameVal = $form['name'] ?? '';
$compVal = $form['company'] ?? '';
$replyTo = filter_var($form['email'] ?? '', FILTER_VALIDATE_EMAIL) ? $form['email'] : '';

// Şifre yanlışsa ya da SMTP cevap vermezse talep kaybolmasın: aynı mail sunucunun posta servisiyle gönderilir.
$talepGonder = function (bool $smtp) use ($yeniMail, $MAIL_TO, $replyTo, $nameVal, $compVal, $htmlBody, $files) {
    $mail = $yeniMail($smtp);
    $mail->addAddress($MAIL_TO);
    if ($replyTo)
        $mail->addReplyTo($replyTo);

    // Konu
    $mail->Subject = 'ArmaWeld - Teklif: ' . $nameVal . ' / ' . $compVal;

    // İçerik
    $mail->isHTML(true);
    $mail->Body = $htmlBody;
    $mail->AltBody = strip_tags($htmlBody);

    // Ekler (base64 → binary)
    foreach ($files as $f) {
        if (empty($f['content']) || empty($f['name']))
            continue;
        $fn = preg_replace('/[^\w.\-]/', '_', $f['name']);
        $binary = base64_decode($f['content']);
        $mail->addStringAttachment($binary, $fn);
    }

    $mail->send();
};

try {
    try {
        $talepGonder($USE_SMTP);
    } catch (Exception $e) {
        if (!$USE_SMTP) throw $e;
        error_log('mail.php SMTP hatasi, mail() deneniyor: ' . $e->getMessage());
        $USE_SMTP = false;
        $talepGonder(false);
    }

    // Otomatik onay e-postası (müşteriye); yalnız armaweld.com adına doğrulanan SMTP ile
    if ($replyTo && $USE_SMTP) {
      $auto = $yeniMail(true);
      $auto->addAddress($replyTo, $nameVal);
      $t = $AUTO[$lang] ?? $AUTO['en'];
      $auto->Subject = 'ArmaWeld: ' . $t['subject'];
      $autoBody = '<div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;">'
        . '<h2 style="color:#111;">' . $t['title'] . '</h2>'
        . '<p>' . $t['hello'] . ' ' . htmlspecialchars($nameVal, ENT_QUOTES, 'UTF-8') . ',</p>'
        . '<p>' . $t['body'] . '</p>'
        . '<p style="font-size:13px;color:#666;">ArmaWeld · Fevziçakmak Mah. 10758. Sk. No: 25/H · Karatay / Konya</p>'
        . '</div>';
      $auto->isHTML(true);
      $auto->Body = $autoBody;
      $auto->AltBody = strip_tags($autoBody);
      try { $auto->send(); } catch (Exception $ignored) {}
    }

    echo json_encode(['success' => true]);

} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}
