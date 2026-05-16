<?php
header('Content-Type: application/json');
session_start();
require 'db.php';
if (empty($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'error' => 'Не авторизован']); exit;
}
$uid = $_SESSION['user_id'];

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $s = $pdo->prepare('
        SELECT r.id, r.visit_date, r.payment, r.status, r.created, s.title
        FROM requests r
        JOIN services s ON s.id = r.service_id
        WHERE r.user_id = ?
        ORDER BY r.created DESC
    ');
    $s->execute([$uid]);
    echo json_encode($s->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $d          = json_decode(file_get_contents('php://input'), true);
    $service_id = intval($d['service_id'] ?? 0);
    $visit_date = trim($d['visit_date']   ?? '');
    $payment    = trim($d['payment']      ?? '');

    if (!$service_id || !$visit_date || !$payment) {
        echo json_encode(['success' => false, 'error' => 'Заполните все поля']); exit;
    }

    // Дата не в прошлом
    $today = new DateTime('today');
    $dt    = new DateTime($visit_date);
    if ($dt < $today) {
        echo json_encode(['success' => false, 'error' => 'Дата не может быть в прошлом']); exit;
    }

    $s = $pdo->prepare('INSERT INTO requests (user_id, service_id, visit_date, payment) VALUES (?, ?, ?, ?)');
    $s->execute([$uid, $service_id, $visit_date, $payment]);
    echo json_encode(['success' => true]);
    exit;
}
?>
