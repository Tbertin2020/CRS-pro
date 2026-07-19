<?php
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/response.php';

function b64url(string $s): string { return rtrim(strtr(base64_encode($s), '+/', '-_'), '='); }
function b64url_dec(string $s): string { return base64_decode(strtr($s, '-_', '+/')); }

function token_issue(array $payload): string {
    $payload['iat'] = time();
    $payload['exp'] = time() + 60 * 60 * 12;
    $body = b64url(json_encode($payload));
    $sig  = b64url(hash_hmac('sha256', $body, JWT_SECRET, true));
    return $body . '.' . $sig;
}

function token_verify(string $token): ?array {
    $parts = explode('.', $token);
    if (count($parts) !== 2) return null;
    [$body, $sig] = $parts;
    $expected = b64url(hash_hmac('sha256', $body, JWT_SECRET, true));
    if (!hash_equals($expected, $sig)) return null;
    $payload = json_decode(b64url_dec($body), true);
    if (!is_array($payload) || ($payload['exp'] ?? 0) < time()) return null;
    return $payload;
}

function current_user(): ?array {
    $hdr = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (!$hdr && function_exists('getallheaders')) {
        $h = getallheaders();
        $hdr = $h['Authorization'] ?? $h['authorization'] ?? '';
    }
    if (!preg_match('/Bearer\s+(.+)/i', $hdr, $m)) return null;
    $p = token_verify(trim($m[1]));
    if (!$p) return null;
    $stmt = db()->prepare('SELECT id, full_name, username, email, phone, role, status, sector_id, cell_id FROM users WHERE id=?');
    $stmt->execute([$p['uid']]);
    return $stmt->fetch() ?: null;
}

function require_user(): array {
    $u = current_user();
    if (!$u) fail('Unauthorized', 401);
    if ($u['status'] !== 'active') fail('Account not active', 403);
    return $u;
}

function require_role(array $roles): array {
    $u = require_user();
    if (!in_array($u['role'], $roles, true)) fail('Forbidden', 403);
    return $u;
}

/**
 * Returns SQL WHERE fragment + params to scope rows by user role.
 * Rows must have sector_id and cell_id columns.
 */
function scope_for(array $u): array {
    if ($u['role'] === 'admin') return ['1=1', []];
    if ($u['role'] === 'sizu')  return ['sector_id = ?', [$u['sector_id']]];
    return ['cell_id = ?', [$u['cell_id']]];
}
