<?php
function route_reports(string $path, string $method): void {
    $u = require_user();

    if ($path === '/reports' && $method === 'GET') {
        [$where,$p] = scope_for($u);
        $st = db()->prepare("SELECT r.*, s.name AS sector_name, c.name AS cell_name, u.full_name AS author
            FROM reports r
            LEFT JOIN sectors s ON s.id=r.sector_id
            LEFT JOIN cells   c ON c.id=r.cell_id
            LEFT JOIN users   u ON u.id=r.created_by
            WHERE $where ORDER BY r.period_end DESC, r.id DESC");
        $st->execute($p);
        json_out($st->fetchAll());
    }

    if ($path === '/reports' && $method === 'POST') {
        $d = body();
        $f = need($d, ['title','period_start','period_end','summary']);
        $sector_id = $u['sector_id'] ?: ($d['sector_id'] ?? null);
        $cell_id   = $u['cell_id']   ?: ($d['cell_id']   ?? null);
        if (!$sector_id) fail('Sector required', 422);

        // Compute case count over the period within scope
        [$where,$wp] = scope_for($u);
        $st = db()->prepare("SELECT COUNT(*) FROM cases WHERE $where AND occurred_on BETWEEN ? AND ?");
        $st->execute(array_merge($wp, [$f['period_start'], $f['period_end']]));
        $count = (int)$st->fetchColumn();

        $st = db()->prepare('INSERT INTO reports (title,period_start,period_end,summary,cases_count,sector_id,cell_id,created_by)
            VALUES (?,?,?,?,?,?,?,?)');
        $st->execute([$f['title'],$f['period_start'],$f['period_end'],$f['summary'],$count,$sector_id,$cell_id,$u['id']]);
        json_out(['id'=>db()->lastInsertId(),'cases_count'=>$count], 201);
    }

    if (preg_match('#^/reports/(\d+)$#', $path, $m) && $method === 'GET') {
        $st = db()->prepare("SELECT r.*, s.name AS sector_name, c.name AS cell_name, u.full_name AS author
            FROM reports r
            LEFT JOIN sectors s ON s.id=r.sector_id
            LEFT JOIN cells   c ON c.id=r.cell_id
            LEFT JOIN users   u ON u.id=r.created_by
            WHERE r.id=?");
        $st->execute([$m[1]]);
        $r = $st->fetch(); if (!$r) fail('Not found',404);
        json_out($r);
    }

    if (preg_match('#^/reports/(\d+)$#', $path, $m) && $method === 'DELETE') {
        require_role(['admin','sizu']);
        db()->prepare('DELETE FROM reports WHERE id=?')->execute([$m[1]]);
        json_out(['ok'=>true]);
    }
}
