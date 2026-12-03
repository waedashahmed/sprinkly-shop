<?php

require 'db.php';
require_method('GET');
require_staff();  

$stmt = db()->query(
    'SELECT id, customer_name, table_number, booking_date, booking_time, guests,
            booking_type, cake_message, balloons, status
     FROM bookings
     ORDER BY booking_date, booking_time, table_number'
);
$rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

foreach ($rows as &$row) {
    $row['booking_time'] = substr($row['booking_time'], 0, 5); 
    $row['balloons']     = (bool) $row['balloons'];
}

respond(['ok' => true, 'bookings' => $rows]);
