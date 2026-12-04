CREATE DATABASE keylogger_db;

USE keylogger_db;

CREATE TABLE logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    site VARCHAR(255),
    field_name VARCHAR(255),
    captured_value VARCHAR(255),
    input_type VARCHAR(50),
    captured_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
