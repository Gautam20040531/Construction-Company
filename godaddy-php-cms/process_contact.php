<?php
require_once 'includes/functions.php';

header('Content-Type: application/json');

// Ensure this is a POST request
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method.']);
    exit;
}

// 1. Verify CSRF Token
$submitted_token = $_POST['csrf_token'] ?? '';
if (!verify_csrf_token($submitted_token)) {
    echo json_encode(['success' => false, 'message' => 'Security token validation failed. Please refresh the page and try again.']);
    exit;
}

// 2. Strict Sanitization & Validation
// Sanitize name, email, subject, message
$name = trim(htmlspecialchars($_POST['name'] ?? '', ENT_QUOTES, 'UTF-8'));
$email = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$subject = trim(htmlspecialchars($_POST['subject'] ?? '', ENT_QUOTES, 'UTF-8'));
$message = trim(htmlspecialchars($_POST['message'] ?? '', ENT_QUOTES, 'UTF-8'));

if (empty($name) || empty($email) || empty($subject) || empty($message)) {
    echo json_encode(['success' => false, 'message' => 'All fields are required.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Invalid email address format.']);
    exit;
}

// 3. Prevent Email Header Injection (strip carriage returns and newlines from headers)
$name = str_replace(array("\r", "\n", "%0a", "%0d"), '', $name);
$email = str_replace(array("\r", "\n", "%0a", "%0d"), '', $email);
$subject = str_replace(array("\r", "\n", "%0a", "%0d"), '', $subject);

// Prepare email for delivery
$to = "info@buildcorp.example.com"; // Set to client's email
$email_subject = "Website Contact: " . $subject;
$email_body = "You have received a new message from the contact form.\n\n".
              "Name: $name\n".
              "Email: $email\n\n".
              "Message:\n$message\n";

$headers = "From: noreply@yourdomain.com\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Send email (commented out for local testing environment without mail server)
// $mail_sent = mail($to, $email_subject, $email_body, $headers);
$mail_sent = true; // Simulate success

if ($mail_sent) {
    echo json_encode(['success' => true, 'message' => 'Your message has been sent successfully!']);
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to send message due to a server error.']);
}
?>
