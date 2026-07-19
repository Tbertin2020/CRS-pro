<?php
function route_children(string $path, string $method): void {
    $u = require_user();

    if ($path === '/children' && $method === 'GET') {
        [$where,$p] = scope_for($u);
        $st = db()->prepare("SELECT ch.*, s.name AS sector_name, c.name AS cell_name
            FROM children ch
            LEFT JOIN sectors s ON s.id=ch.sector_id
            LEFT JOIN cells   c ON c.id=ch.cell_id
            WHERE $where ORDER BY ch.created_at DESC");
        $st->execute($p);
        json_out($st->fetchAll());
    }

    if ($path === '/children' && $method === 'POST') {
        $d = body();
        $f = need($d, ['full_name','gender']);
        $sector_id = $u['sector_id'] ?: ($d['sector_id'] ?? null);
        $cell_id   = $u['cell_id']   ?: ($d['cell_id']   ?? null);
        $st = db()->prepare('INSERT INTO children (full_name,gender,date_of_birth,parent_name,parent_phone,address,sector_id,cell_id,created_by)
            VALUES (?,?,?,?,?,?,?,?,?)');
        $st->execute([$f['full_name'],$f['gender'],
            $d['date_of_birth'] ?? null, $d['parent_name'] ?? null, $d['parent_phone'] ?? null,
            $d['address'] ?? null, $sector_id, $cell_id, $u['id']]);
        json_out(['id' => db()->lastInsertId()], 201);
    }

    if (preg_match('#^/children/(\d+)$#', $path, $m) && $method === 'DELETE') {
        require_role(['admin','sizu']);
        db()->prepare('DELETE FROM children WHERE id=?')->execute([$m[1]]);
        json_out(['ok'=>true]);
    }
}
