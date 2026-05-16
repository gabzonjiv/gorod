<?php
header('Content-Type: application/json');
session_start();
require 'db.php';

// GET — все заявки
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $s = $pdo->query('
        SELECT r.id, r.visit_date, r.payment, r.status, r.created,
               u.login, u.fio,
               s.title
        FROM requests r
        JOIN users    u ON u.id = r.user_id
        JOIN services s ON s.id = r.service_id
        ORDER BY r.created DESC
    ');
    echo json_encode($s->fetchAll(PDO::FETCH_ASSOC));
    exit;
}

// PATCH — сменить статус
if ($_SERVER['REQUEST_METHOD'] === 'PATCH') {
    $d      = json_decode(file_get_contents('php://input'), true);
    $id     = intval($d['id']     ?? 0);
    $status = trim($d['status']   ?? '');
    $s = $pdo->prepare('UPDATE requests SET status = ? WHERE id = ?');
    $s->execute([$status, $id]);
    echo json_encode(['success' => true]);
    exit;
}
?>
