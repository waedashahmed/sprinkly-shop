<?php
require 'db.php';
require_method('POST');
require_staff();

const STATUSES = ['new', 'baking', 'ready', 'picked up'];

$in     = read_json();
$id     = filter_var($in['id'] ?? null, FILTER_VALIDATE_INT);
$status = clean($in['status'] ?? '');

if ($id === false) {
    respond(['ok' => false, 'error' => 'Unknown order'], 422);
}
if (!in_array($status, STATUSES, true)) {
    respond(['ok' => false, 'error' => 'Unknown status'], 422);
}

$stmt = db()->prepare('UPDATE cake_orders SET status = ? WHERE id = ?');
$stmt->execute([$status, $id]);

respond(['ok' => true]);
