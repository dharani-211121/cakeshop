<?php
// backend/feedback_process.php

include 'db.php'; // Include database connection

if ($_SERVER['REQUEST_METHOD'] === 'POST') {

    // Get form data safely
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $message = trim($_POST['message'] ?? '');

    // Basic validation
    if ($name === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === '') {
        header('Location: ../feedback.html?status=error&msg=invalid');
        exit;
    }

    // Prepare SQL statement
    $stmt = $conn->prepare("INSERT INTO feedback (name, email, message) VALUES (?, ?, ?)");
    if (!$stmt) {
        die("Prepare failed: " . $conn->error);
    }

    $stmt->bind_param("sss", $name, $email, $message);

    // Execute
    if ($stmt->execute()) {
        header('Location: ../feedback.html?status=success');
        exit;
    } else {
        header('Location: ../feedback.html?status=error&msg=db');
        exit;
    }

    $stmt->close();
}

$conn->close();
?>
