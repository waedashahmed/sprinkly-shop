<?php
require 'db.php';
require_method('GET');

$date = clean($_GET['date'] ?? '');
$time = clean($_GET['time'] ?? '');

$d = DateTime::createFromFormat('Y-m-d', $date);
if (!$d || $d->format('Y-m-d') !== $date || !preg_match('/^([01]\d|2[0-3]):[0-5]\d$/', $time)) {
    respond(['ok' => true, 'booked' => []]);  
}

$stmt = db()->prepare('SELECT table_number FROM bookings WHERE booking_date = ? AND booking_time = ?');
$stmt->execute([$date, $time . ':00']);

respond(['ok' => true, 'booked' => array_map('intval', $stmt->fetchAll(PDO::FETCH_COLUMN))]);
