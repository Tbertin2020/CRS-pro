<?php
require_once __DIR__ . '/config/cors.php';
require_once __DIR__ . '/config/db.php';
require_once __DIR__ . '/lib/response.php';
require_once __DIR__ . '/lib/auth.php';

// Resolve route relative to this script's folder, so it works at /crs-api/...
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$base = rtrim(str_replace('\\','/', dirname($_SERVER['SCRIPT_NAME'])), '/');
$path = $uri;
if ($base && str_starts_with($uri, $base)) $path = substr($uri, strlen($base));
$path = '/' . trim($path, '/');

$method = $_SERVER['REQUEST_METHOD'];

try {
    // Public
    if ($path === '/' || $path === '/health') json_out(['ok'=>true,'service'=>'crs-api']);

    if ($path === '/auth/login'    && $method==='POST') { require __DIR__.'/routes/auth.php'; auth_login();    }
    if ($path === '/auth/register' && $method==='POST') { require __DIR__.'/routes/auth.php'; auth_register(); }
    if ($path === '/auth/me'       && $method==='GET' ) { require __DIR__.'/routes/auth.php'; auth_me();       }

    if ($path === '/locations'     && $method==='GET' ) { require __DIR__.'/routes/locations.php'; loc_all(); }

    // Resource handlers
    foreach (['users','cases','reports','children','suspects','stats'] as $r) {
        if (str_starts_with($path, "/$r")) {
            require __DIR__ . "/routes/$r.php";
            call_user_func("route_$r", $path, $method);
        }
    }

    fail('Not found: ' . $path, 404);
} catch (PDOException $e) {
    fail('Database error: ' . $e->getMessage(), 500);
} catch (Throwable $e) {
    fail('Server error: ' . $e->getMessage(), 500);
}
