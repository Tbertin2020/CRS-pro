<?php
function route_stats(string $path, string $method): void {
    if ($path !== '/stats' || $method !== 'GET') return;
    $u = require_user();
    [$where,$p] = scope_for($u);
    $q = function(string $sql) use ($where, $p) {
        $st = db()->prepare(str_replace('{WHERE}', $where, $sql));
        $st->execute($p);
        return $st;
    };

    $totalCases     = (int)$q("SELECT COUNT(*) FROM cases WHERE {WHERE}")->fetchColumn();
    $openCases      = (int)$q("SELECT COUNT(*) FROM cases WHERE {WHERE} AND status='open'")->fetchColumn();
    $closedCases    = (int)$q("SELECT COUNT(*) FROM cases WHERE {WHERE} AND status='closed'")->fetchColumn();
    $children       = (int)$q("SELECT COUNT(*) FROM children WHERE {WHERE}")->fetchColumn();
    $suspects       = (int)$q("SELECT COUNT(*) FROM suspects WHERE {WHERE}")->fetchColumn();
    $reports        = (int)$q("SELECT COUNT(*) FROM reports WHERE {WHERE}")->fetchColumn();

    $byCategory = $q("SELECT category, COUNT(*) AS n FROM cases WHERE {WHERE} GROUP BY category")->fetchAll();
    $byMonth = $q("SELECT DATE_FORMAT(occurred_on,'%Y-%m') AS month, COUNT(*) AS n
                   FROM cases WHERE {WHERE} AND occurred_on >= DATE_SUB(CURDATE(), INTERVAL 12 MONTH)
                   GROUP BY month ORDER BY month")->fetchAll();

    $pendingUsers = 0;
    if (in_array($u['role'], ['admin','sizu'], true)) {
        $sql = "SELECT COUNT(*) FROM users WHERE status='pending'";
        $params = [];
        if ($u['role']==='sizu') { $sql .= ' AND sector_id=? AND role=\'izu\''; $params[] = $u['sector_id']; }
        $st = db()->prepare($sql); $st->execute($params);
        $pendingUsers = (int)$st->fetchColumn();
    }

    json_out([
        'totals' => compact('totalCases','openCases','closedCases','children','suspects','reports','pendingUsers'),
        'byCategory' => $byCategory,
        'byMonth'    => $byMonth,
    ]);
}
