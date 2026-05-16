<?php
header('Content-Type: application/json');
require 'db.php';
$d = json_decode(file_get_contents('php://input'), true);
$fio      = trim($d['fio']      ?? '');
$login    = trim($d['login']    ?? '');
$password = trim($d['password'] ?? '');
$phone    = trim($d['phone']    ?? '');
$email    = trim($d['email']    ?? '');

if (!$fio || !$login || !$password || !$phone || !$email) {
    echo json_encode(['success' => false, 'error' => 'Заполните все поля']); exit;
}
if (!preg_match('/^[а-яёА-ЯЁ\s]+$/u', $fio)) {
    echo json_encode(['success' => false, 'error' => 'ФИО: только кириллица и пробелы']); exit;
}
if (!preg_match('/^[a-zA-Z0-9]{6,}$/', $login)) {
    echo json_encode(['success' => false, 'error' => 'Логин: латиница и цифры, мин. 6']); exit;
}
if (strlen($password) < 8) {
    echo json_encode(['success' => false, 'error' => 'Пароль: минимум 8 символов']); exit;
}
if (!preg_match('/^\+7\(\d{3}\)\d{3}-\d{2}-\d{2}$/', $phone)) {
    echo json_encode(['success' => false, 'error' => 'Телефон: +7(XXX)XXX-XX-XX']); exit;
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'error' => 'Неверный email']); exit;
}

$s = $pdo->prepare('SELECT id FROM users WHERE login = ? OR email = ?');
$s->execute([$login, $email]);
if ($s->fetch()) {
    echo json_encode(['success' => false, 'error' => 'Логин или email уже заняты']); exit;
}

$s = $pdo->prepare('INSERT INTO users (login, password, fio, phone, email) VALUES (?, md5(?), ?, ?, ?)');
$s->execute([$login, $password, $fio, $phone, $email]);
echo json_encode(['success' => true]);
?>
