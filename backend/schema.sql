SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS cake_orders;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS users;
SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE users (
  id         INT AUTO_INCREMENT,
  name       VARCHAR(50)  NOT NULL,
  email      VARCHAR(100) NOT NULL,
  password   VARCHAR(255) NOT NULL,
  role       VARCHAR(10)  NOT NULL DEFAULT 'customer',
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_users_email (email)
);

CREATE TABLE bookings (
  id            INT AUTO_INCREMENT,
  user_id       INT          NULL,
  customer_name VARCHAR(50)  NOT NULL,
  table_number  INT          NOT NULL,
  booking_date  DATE         NOT NULL,
  booking_time  TIME         NOT NULL,
  guests        INT          NOT NULL,
  booking_type  VARCHAR(20)  NOT NULL DEFAULT 'Regular',
  cake_message  VARCHAR(100) NULL,
  balloons      TINYINT(1)   NOT NULL DEFAULT 0,
  status        VARCHAR(20)  NOT NULL DEFAULT 'confirmed',
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_table_slot (table_number, booking_date, booking_time),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE cake_orders (
  id            INT AUTO_INCREMENT,
  user_id       INT          NULL,
  customer_name VARCHAR(50)  NOT NULL,
  flavor        VARCHAR(20)  NOT NULL,
  size          VARCHAR(10)  NOT NULL,
  message       VARCHAR(100) NULL,
  pickup        VARCHAR(50)  NOT NULL,
  price         INT          NOT NULL,
  status        VARCHAR(20)  NOT NULL DEFAULT 'new',
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

INSERT INTO users (name, email, password, role) VALUES
('Cafe Staff', 'staff@sprinkly.example', '$2y$10$ZvoxNEjiuvYt5CuQir99DuUGNvCpKsgUgxTY/nzvs22R.iQXFasGG', 'staff'),
('Demo Customer', 'customer@sprinkly.example', '$2y$10$VxmS/uN9kF5fWc1E0a927.Ty0sovVLhiCVR62ZrfoxJkXFdKj6/XG', 'customer');
