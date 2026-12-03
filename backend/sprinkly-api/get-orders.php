<?php

require 'db.php';
require_method('GET');
require_staff();

$stmt = db()->query(
    'SELECT id, customer_name, flavor, size, message, pickup, price, status, created_at
     FROM cake_orders
     ORDER BY id DESC'
);

respond(['ok' => true, 'orders' => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
