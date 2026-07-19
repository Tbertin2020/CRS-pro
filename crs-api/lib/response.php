<?php
function json_out($data, int $code = 200): void {
    http_response_code($code);
    echo json_encode($data);
    exit;
}
function fail(string $msg, int $code = 400): void {
    json_out(['error' => $msg], $code);
}
function body(): array {
    $raw = file_get_contents('php://input');
    if (!$raw) return [];
    $d = json_decode($raw, true);
    return is_array($d) ? $d : [];
}
function need(array $data, array $fields): array {
    $out = [];
    foreach ($fields as $f) {
        if (!isset($data[$f]) || $data[$f] === '') fail("Missing field: $f", 422);
        $out[$f] = $data[$f];
    }
    return $out;
}
