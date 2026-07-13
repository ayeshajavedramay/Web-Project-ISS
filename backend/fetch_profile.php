<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}
include 'connection.php';

$rawData = file_get_contents("php://input");
$data = json_decode($rawData, true);

if (isset($data['email'])) {
    $email = mysqli_real_escape_string($conn, $data['email']);
    $sql = "SELECT * FROM `users` WHERE `email` = '$email' LIMIT 1";
    $result = mysqli_query($conn, $sql);
    
    if ($result && mysqli_num_rows($result) > 0) {
        $user = mysqli_fetch_assoc($result);
        // Remove password fields for safety
        unset($user['password']); 
        unset($user['cpassword']);
        http_response_code(200);
        echo json_encode($user);
    } else {
        http_response_code(404);
        echo json_encode(array("message" => "User profile not found."));
    }
} else {
    http_response_code(400);
    echo json_encode(array("message" => "Email is required."));
}
?>
