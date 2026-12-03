<?php

require 'db.php';
require_method('POST');

$in       = read_json();
$email    = strtolower(trim($in['email'] ?? ''));
$password = $in['password'] ?? '';

$stmt = db()->prepare('SELECT id, name, email, password, role FROM users WHERE email = ?');
$stmt->execute([$email]);
$row = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$row || !password_verify($password, $row['password'])) {
    respond(['ok' => false, 'error' => 'Invalid email or password'], 401);
}

session_regenerate_id(true);
$user = ['id' => (int) $row['id'], 'name' => $row['name'], 'email' => $row['email'], 'role' => $row['role']];
$_SESSION['user'] = $user;

respond(['ok' => true, 'user' => $user]);
