<?php
header('Content-Type: application/json');
session_start();
require 'db.php';
$d        = json_decode(file_get_contents('php://input'), true);
$login    = trim($d['login']    ?? '');
$password = trim($d['password'] ?? '');
if (!$login || !$password) {
    echo json_encode(['success' => false, 'error' => 'Заполните все поля']); exit;
}
$s = $pdo->prepare('SELECT id, login, role FROM users WHERE login = ? AND password = md5(?)');
$s->execute([$login, $password]);
$user = $s->fetch(PDO::FETCH_ASSOC);
if (!$user) {
    echo json_encode(['success' => false, 'error' => 'Неверный логин или пароль']); exit;
}
$_SESSION['user_id'] = $user['id'];
$_SESSION['login']   = $user['login'];
$_SESSION['role']    = $user['role'];
echo json_encode(['success' => true, 'login' => $user['login'], 'role' => $user['role']]);
?>
