<?php

require 'db.php';
require_method('POST');
require_staff();

$in = read_json();
$id = filter_var($in['id'] ?? null, FILTER_VALIDATE_INT);
if ($id === false) {
    respond(['ok' => false, 'error' => 'Unknown booking'], 422);
}

$stmt = db()->prepare('DELETE FROM bookings WHERE id = ?');
$stmt->execute([$id]);

respond(['ok' => true]);
