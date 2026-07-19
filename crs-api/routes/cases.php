<?php
function route_cases(string $path, string $method): void {
    $u = require_user();

    if ($path === '/cases' && $method === 'GET') {
        [$where,$p] = scope_for($u);
        $st = db()->prepare("SELECT cs.*, ch.full_name AS child_name, sp.full_name AS suspect_name,
                s.name AS sector_name, c.name AS cell_name
            FROM cases cs
            LEFT JOIN children ch ON ch.id=cs.child_id
            LEFT JOIN suspects sp ON sp.id=cs.suspect_id
            LEFT JOIN sectors s   ON s.id=cs.sector_id
            LEFT JOIN cells   c   ON c.id=cs.cell_id
            WHERE $where ORDER BY cs.occurred_on DESC, cs.id DESC");
        $st->execute($p);
        json_out($st->fetchAll());
    }

    if ($path === '/cases' && $method === 'POST') {
        $d = body();
        $f = need($d, ['title','category','description','occurred_on']);
        $sector_id = $u['sector_id'] ?: ($d['sector_id'] ?? null);
        $cell_id   = $u['cell_id']   ?: ($d['cell_id']   ?? null);
        if (!$sector_id || !$cell_id) fail('Sector and cell required', 422);
        $st = db()->prepare('INSERT INTO cases (title,category,description,occurred_on,status,child_id,suspect_id,sector_id,cell_id,created_by)
            VALUES (?,?,?,?,?,?,?,?,?,?)');
        $st->execute([$f['title'],$f['category'],$f['description'],$f['occurred_on'],
            $d['status'] ?? 'open',
            $d['child_id'] ?? null, $d['suspect_id'] ?? null,
            $sector_id, $cell_id, $u['id']]);
        json_out(['id'=>db()->lastInsertId()], 201);
    }

    if (preg_match('#^/cases/(\d+)$#', $path, $m) && $method === 'GET') {
        $st = db()->prepare("SELECT cs.*, ch.full_name AS child_name, sp.full_name AS suspect_name,
                s.name AS sector_name, c.name AS cell_name
            FROM cases cs
            LEFT JOIN children ch ON ch.id=cs.child_id
            LEFT JOIN suspects sp ON sp.id=cs.suspect_id
            LEFT JOIN sectors s   ON s.id=cs.sector_id
            LEFT JOIN cells   c   ON c.id=cs.cell_id
            WHERE cs.id=?");
        $st->execute([$m[1]]);
        $r = $st->fetch(); if (!$r) fail('Not found',404);
        json_out($r);
    }

    if (preg_match('#^/cases/(\d+)/status$#', $path, $m) && $method === 'PATCH') {
        require_role(['admin','sizu']);
        $d = body();
        if (!in_array($d['status'] ?? '', ['open','under_investigation','referred','closed'], true)) fail('Invalid status',422);
        db()->prepare('UPDATE cases SET status=? WHERE id=?')->execute([$d['status'], $m[1]]);
        json_out(['ok'=>true]);
    }

    if (preg_match('#^/cases/(\d+)$#', $path, $m) && $method === 'DELETE') {
        require_role(['admin','sizu']);
        db()->prepare('DELETE FROM cases WHERE id=?')->execute([$m[1]]);
        json_out(['ok'=>true]);
    }
}
