<?php
require 'db.php';
require_method('POST');

$in       = read_json();
$name     = clean($in['name'] ?? '');
$email    = strtolower(trim($in['email'] ?? ''));
$password = $in['password'] ?? '';         

if ($name === '' || strlen($name) > 50) {
    respond(['ok' => false, 'error' => 'Please enter your name (up to 50 characters)'], 422);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 100) {
    respond(['ok' => false, 'error' => 'Please enter a valid email'], 422);
}
if (strlen($password) < 8 || strlen($password) > 72) {
    respond(['ok' => false, 'error' => 'The password must be 8 to 72 characters'], 422);
}

$hash = password_hash($password, PASSWORD_BCRYPT);

try {
    $stmt = db()->prepare('INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)');
    $stmt->execute([$name, $email, $hash, 'customer']);
} catch (PDOException $e) {
    if ($e->errorInfo[1] === 1062) {   
        respond(['ok' => false, 'error' => 'This email already has an account. Please sign in.'], 409);
    }
    error_log($e->getMessage());
    respond(['ok' => false, 'error' => 'Server error'], 500);
}

session_regenerate_id(true);
$user = ['id' => (int) db()->lastInsertId(), 'name' => $name, 'email' => $email, 'role' => 'customer'];
$_SESSION['user'] = $user;

respond(['ok' => true, 'user' => $user], 201);
