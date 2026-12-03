<?php
require 'db.php';
require_method('GET');

respond(['ok' => true, 'user' => current_user()]);
