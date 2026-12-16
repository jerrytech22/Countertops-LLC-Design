<?php
declare(strict_types=1);

$targetDir = null;
if (file_exists(__DIR__ . '/site/index.html')) {
    $targetDir = 'site';
} elseif (file_exists(__DIR__ . '/dist/index.html')) {
    $targetDir = 'dist';
}

if ($targetDir !== null) {
    $html = file_get_contents(__DIR__ . '/' . $targetDir . '/index.html');
    if ($html !== false) {
        $html = str_replace(
            ['src="./assets/', 'href="./assets/', 'href="./dl-countertops-elementor-template.json"'],
            ['src="./' . $targetDir . '/assets/', 'href="./' . $targetDir . '/assets/', 'href="./' . $targetDir . '/dl-countertops-elementor-template.json"'],
            $html
        );
        $html = str_replace(
            '<head>',
            "<head>\n    <script>window.__DL_ASSET_BASE__ = './{$targetDir}/';</script>",
            $html
        );
        header('Content-Type: text/html; charset=UTF-8');
        echo $html;
        exit;
    }
}

http_response_code(503);
header('Content-Type: text/html; charset=UTF-8');
echo '<!doctype html><html><body style="font-family:sans-serif;padding:40px;background:#0b0b0b;color:#f8f6f2">'
    . '<h2 style="color:#e6c77a">Compiled site folder missing</h2>'
    . '<p>Expected <code>site/index.html</code> or <code>dist/index.html</code> inside <code>'
    . htmlspecialchars(__DIR__, ENT_QUOTES, 'UTF-8')
    . '</code>. Push the latest commit from AI Studio and run <strong>Update from Remote</strong> in cPanel.</p>'
    . '</body></html>';
