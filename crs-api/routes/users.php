<?php
function route_users(string $path, string $method): void {
    if ($path === '/users' && $method === 'GET') {
        $u = require_role(['admin','sizu']);
        $sql = 'SELECT u.id,u.full_name,u.username,u.email,u.phone,u.role,u.status,u.sector_id,u.cell_id,u.created_at,
                       s.name AS sector_name, c.name AS cell_name
                FROM users u
                LEFT JOIN sectors s ON s.id=u.sector_id
                LEFT JOIN cells   c ON c.id=u.cell_id';
        $params = [];
        if ($u['role'] === 'sizu') { $sql .= ' WHERE u.sector_id = ?'; $params[] = $u['sector_id']; }
        $sql .= ' ORDER BY u.created_at DESC';
        $st = db()->prepare($sql); $st->execute($params);
        json_out($st->fetchAll());
    }

    if (preg_match('#^/users/(\d+)/status$#', $path, $m) && $method === 'PATCH') {
        $actor = require_role(['admin','sizu']);
        $d = body(); $status = $d['status'] ?? '';
        if (!in_array($status, ['active','inactive','pending'], true)) fail('Invalid status',422);
        $target = db()->prepare('SELECT * FROM users WHERE id=?'); $target->execute([$m[1]]);
        $t = $target->fetch(); if (!$t) fail('User not found',404);
        if ($actor['role']==='sizu' && ($t['role']!=='izu' || $t['sector_id']!=$actor['sector_id']))
            fail('Forbidden',403);
        db()->prepare('UPDATE users SET status=? WHERE id=?')->execute([$status, $m[1]]);
        json_out(['ok'=>true]);
    }

    if (preg_match('#^/users/(\d+)$#', $path, $m) && $method === 'DELETE') {
        require_role(['admin']);
        db()->prepare('DELETE FROM users WHERE id=? AND role<>"admin"')->execute([$m[1]]);
        json_out(['ok'=>true]);
    }
}
