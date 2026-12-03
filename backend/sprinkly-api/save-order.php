<?php
require 'db.php';
require_method('POST');

const FLAVORS = ['Chocolate', 'Vanilla', 'Strawberry'];
const PRICES  = ['Small' => 25, 'Medium' => 35, 'Large' => 45];

$user = current_user();
if ($user === null) {
    respond(['ok' => false, 'error' => 'Please sign in to order a cake'], 401);
}

$in      = read_json();

if ($user['role'] === 'staff') {
    $name   = clean($in['customer_name'] ?? '');
    $userId = null;
    if ($name === '' || strlen($name) > 50) {
        respond(['ok' => false, 'error' => 'Please enter the customer name (up to 50 characters)'], 422);
    }
} else {
    $name   = $user['name'];
    $userId = $user['id'];
}

$flavor  = clean($in['flavor'] ?? '');
$size    = clean($in['size'] ?? '');
$message = clean($in['message'] ?? '');
$pickup  = clean($in['pickup'] ?? '');

if (!in_array($flavor, FLAVORS, true)) {
    respond(['ok' => false, 'error' => 'Unknown flavor'], 422);
}
if (!array_key_exists($size, PRICES)) {
    respond(['ok' => false, 'error' => 'Unknown size'], 422);
}
if (strlen($message) > 100) {
    respond(['ok' => false, 'error' => 'The message is too long (100 characters max)'], 422);
}
if ($pickup === '' || strlen($pickup) > 50) {
    respond(['ok' => false, 'error' => 'Please choose a pick-up day'], 422);
}

$price = PRICES[$size];

try {
    $stmt = db()->prepare(
        'INSERT INTO cake_orders (user_id, customer_name, flavor, size, message, pickup, price)
         VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([$userId, $name, $flavor, $size, $message === '' ? null : $message, $pickup, $price]);
} catch (PDOException $e) {
    error_log($e->getMessage());
    respond(['ok' => false, 'error' => 'Server error'], 500);
}

respond(['ok' => true, 'id' => (int) db()->lastInsertId(), 'price' => $price], 201);
