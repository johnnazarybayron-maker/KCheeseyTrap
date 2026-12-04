<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "keylogger_db");
$result = $conn->query("SELECT * FROM keystrokes ORDER BY id DESC LIMIT 100");
$rows = [];
while ($row = $result->fetch_assoc()) $rows[] = $row;
echo json_encode($rows);
$conn->close();
?>
