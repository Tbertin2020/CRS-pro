<?php
function auth_login(): void {
    $d = body();
    $f = need($d, ['username','password']);
    $stmt = db()->prepare('SELECT * FROM users WHERE username=? OR email=? LIMIT 1');
    $stmt->execute([$f['username'], $f['username']]);
    $u = $stmt->fetch();
    if (!$u || !password_verify($f['password'], $u['password_hash'])) fail('Invalid credentials', 401);
    if ($u['status'] === 'pending')  fail('Account pending approval', 403);
    if ($u['status'] === 'inactive') fail('Account inactive', 403);
    $token = token_issue(['uid' => (int)$u['id'], 'role' => $u['role']]);
    unset($u['password_hash']);
    json_out(['token' => $token, 'user' => $u]);
}

function auth_register(): void {
    $d = body();
    $f = need($d, ['full_name','username','email','password','role']);
    if (!in_array($f['role'], ['izu','sizu'], true)) fail('Invalid role', 422);
    if (strlen($f['password']) < 6) fail('Password too short', 422);

    $sector_id = $d['sector_id'] ?? null;
    $cell_id   = $d['cell_id']   ?? null;
    if ($f['role']==='izu'  && (!$sector_id || !$cell_id)) fail('Sector & cell required', 422);
    if ($f['role']==='sizu' && !$sector_id) fail('Sector required', 422);

    try {
        $stmt = db()->prepare('INSERT INTO users (full_name,username,email,phone,password_hash,role,status,sector_id,cell_id)
            VALUES (?,?,?,?,?,?,?,?,?)');
        $stmt->execute([
            $f['full_name'], $f['username'], $f['email'], $d['phone'] ?? null,
            password_hash($f['password'], PASSWORD_BCRYPT),
            $f['role'], 'pending', $sector_id, $cell_id,
        ]);
    } catch (PDOException $e) {
        if ($e->getCode() === '23000') fail('Username or email already exists', 409);
        throw $e;
    }
    json_out(['ok' => true, 'message' => 'Account created. Waiting for approval.'], 201);
}

function auth_me(): void {
    $u = require_user();
    json_out(['user' => $u]);
}
