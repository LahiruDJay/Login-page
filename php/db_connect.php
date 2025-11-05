<?php
// Database configuration
$servername = "localhost";
$username = "root";  // Default WAMP username
$password = "";      // Default WAMP password
$dbname = "login_app";

// Create connection
$conn = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
else {
     echo "Connected successfully";
}

// Set charset to utf8mb4
$conn->set_charset("utf8mb4");

// Optionally, you can return a success message
// echo "Connected successfully";
?>