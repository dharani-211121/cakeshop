<?php
// backend/db.php

$servername = "localhost";
$username = "root"; // or 'cake_user' if you created a dedicated user
$password = "";     // or the password you set
$dbname = "cake_shop";

$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Set charset
$conn->set_charset("utf8mb4");
?>
