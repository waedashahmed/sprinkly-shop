<?php

require 'db.php';
require_method('POST');
date_default_timezone_set('Asia/Gaza');

const TABLE_SEATS = [1 => 2, 2 => 6, 3 => 4, 4 => 4, 5 => 2, 6 => 6, 7 => 2];
const BOOKING_TYPES = ['Regular', 'Birthday party'];

$user = current_user();
if ($user === null) {
    respond(['ok' => false, 'error' => 'Please sign in to book a table'], 401);
}

$in    = read_json();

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

$table = filter_var($in['table_number'] ?? null, FILTER_VALIDATE_INT);
$date  = clean($in['date'] ?? '');
$time  = clean($in['time'] ?? '');
$guests = filter_var($in['guests'] ?? null, FILTER_VALIDATE_INT);
$type  = clean($in['type'] ?? 'Regular');

if ($table === false || !array_key_exists($table, TABLE_SEATS)) {
    respond(['ok' => false, 'error' => 'Please choose a table from the map'], 422);
}
$d = DateTime::createFromFormat('Y-m-d', $date);
if (!$d || $d->format('Y-m-d') !== $date) {
    respond(['ok' => false, 'error' => 'Please choose a date'], 422);
}
if ($date < date('Y-m-d')) {
    respond(['ok' => false, 'error' => 'The date cannot be in the past'], 422);
}
if (!preg_match('/^([01]\d|2[0-3]):[0-5]\d$/', $time) || $time < '08:00' || $time >= '23:00') {
    respond(['ok' => false, 'error' => 'We are open every day from 8 AM to 11 PM'], 422);
}
if ($guests === false || $guests < 1 || $guests > 6) {
    respond(['ok' => false, 'error' => 'We can host between 1 and 6 guests'], 422);
}
if ($guests > TABLE_SEATS[$table]) {
    respond(['ok' => false, 'error' => "Table $table seats up to " . TABLE_SEATS[$table] . " guests. Please choose a bigger table."], 422);
}
if (!in_array($type, BOOKING_TYPES, true)) {
    respond(['ok' => false, 'error' => 'Unknown booking type'], 422);
}

$message  = null;
$balloons = 0;
if ($type === 'Birthday party') {
    $message = clean($in['cake_message'] ?? '');
    if (strlen($message) > 100) {
        respond(['ok' => false, 'error' => 'The cake message is too long (100 characters max)'], 422);
    }
    $message  = $message === '' ? null : $message;
    $balloons = !empty($in['balloons']) ? 1 : 0;
}

$check = db()->prepare('SELECT COUNT(*) FROM bookings WHERE table_number = ? AND booking_date = ? AND booking_time = ?');
$check->execute([$table, $date, $time . ':00']);
if ($check->fetchColumn() > 0) {
    respond(['ok' => false, 'error' => "Table $table is already booked at that time. Please pick another table or time."], 409);
}

try {
    $stmt = db()->prepare(
        'INSERT INTO bookings
           (user_id, customer_name, table_number, booking_date, booking_time, guests, booking_type, cake_message, balloons)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)'
    );
    $stmt->execute([$userId, $name, $table, $date, $time . ':00', $guests, $type, $message, $balloons]);
} catch (PDOException $e) {
    if ($e->errorInfo[1] === 1062) { 
        respond(['ok' => false, 'error' => "Table $table is already booked at that time. Please pick another table or time."], 409);
    }
    error_log($e->getMessage());
    respond(['ok' => false, 'error' => 'Server error'], 500);
}

respond(['ok' => true, 'id' => (int) db()->lastInsertId()], 201);
