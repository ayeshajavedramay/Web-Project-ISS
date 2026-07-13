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

if (isset($data['email']) && isset($data['fullName'])) {
    $email = mysqli_real_escape_string($conn, $data['email']);
    $fullName = mysqli_real_escape_string($conn, $data['fullName']);
    $phone = mysqli_real_escape_string($conn, $data['phone']);
    $dob = mysqli_real_escape_string($conn, $data['dob']);
    $gender = mysqli_real_escape_string($conn, $data['gender']);
    $address = mysqli_real_escape_string($conn, $data['address']);
    $city = mysqli_real_escape_string($conn, $data['city']);
    $country = mysqli_real_escape_string($conn, $data['country']);

    $sql = "UPDATE `users` SET 
            `fullName` = '$fullName', 
            `phone` = '$phone', 
            `dob` = '$dob', 
            `gender` = '$gender', 
            `address` = '$address', 
            `city` = '$city', 
            `country` = '$country' 
            WHERE `email` = '$email'";

    if (mysqli_query($conn, $sql)) {
        http_response_code(200);
        echo json_encode(array("success" => true, "message" => "Profile updated successfully."));
    } else {
        http_response_code(500);
        echo json_encode(array("success" => false, "message" => "Error: " . mysqli_error($conn)));
    }
} else {
    http_response_code(400);
    echo json_encode(array("success" => false, "message" => "Required fields are missing."));
}
?>
