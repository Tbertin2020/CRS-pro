<?php
function route_suspects(string $path, string $method): void {
    $u = require_user();

    if ($path === '/suspects' && $method === 'GET') {
        [$where,$p] = scope_for($u);
        $st = db()->prepare("SELECT sp.*, s.name AS sector_name, c.name AS cell_name
            FROM suspects sp
            LEFT JOIN sectors s ON s.id=sp.sector_id
            LEFT JOIN cells   c ON c.id=sp.cell_id
            WHERE $where ORDER BY sp.created_at DESC");
        $st->execute($p);
        json_out($st->fetchAll());
    }

    if ($path === '/suspects' && $method === 'POST') {
        $d = body();
        $f = need($d, ['full_name','gender']);
        $sector_id = $u['sector_id'] ?: ($d['sector_id'] ?? null);
        $cell_id   = $u['cell_id']   ?: ($d['cell_id']   ?? null);
        $st = db()->prepare('INSERT INTO suspects (full_name,gender,national_id,phone,address,relation_to_child,sector_id,cell_id,created_by)
            VALUES (?,?,?,?,?,?,?,?,?)');
        $st->execute([$f['full_name'],$f['gender'],
            $d['national_id'] ?? null, $d['phone'] ?? null, $d['address'] ?? null,
            $d['relation_to_child'] ?? null, $sector_id, $cell_id, $u['id']]);
        json_out(['id' => db()->lastInsertId()], 201);
    }

    if (preg_match('#^/suspects/(\d+)$#', $path, $m) && $method === 'DELETE') {
        require_role(['admin','sizu']);
        db()->prepare('DELETE FROM suspects WHERE id=?')->execute([$m[1]]);
        json_out(['ok'=>true]);
    }
}
