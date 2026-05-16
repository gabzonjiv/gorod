CREATE DATABASE IF NOT EXISTS gorod CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gorod;

-- Таблица пользователей
CREATE TABLE users (
    id       INT AUTO_INCREMENT PRIMARY KEY,
    login    VARCHAR(50)  NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    fio      VARCHAR(100) NOT NULL,
    phone    VARCHAR(20)  NOT NULL,
    email    VARCHAR(100) NOT NULL UNIQUE,
    role     ENUM('user','admin') DEFAULT 'user',
    created  DATETIME DEFAULT NOW()
);

-- Таблица услуг
CREATE TABLE services (
    id    INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL
);

-- Таблица заявок
CREATE TABLE requests (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    user_id    INT NOT NULL,
    service_id INT NOT NULL,
    visit_date DATE NOT NULL,
    payment    ENUM('Онлайн','В терминале') NOT NULL,
    status     ENUM('Новая','В обработке','Готово') DEFAULT 'Новая',
    created    DATETIME DEFAULT NOW(),
    FOREIGN KEY (user_id)    REFERENCES users(id),
    FOREIGN KEY (service_id) REFERENCES services(id)
);

-- Фиксированные услуги по заданию
INSERT INTO services (title) VALUES
('Замена паспорта'),
('Справка о несудимости'),
('Выписка из ЕГРН');

-- Админ: логин admin, пароль City2026 (по заданию)
INSERT INTO users (login, password, fio, phone, email, role) VALUES
('admin', md5('City2026'), 'Администратор', '+7(000)000-00-00', 'admin@gorod.ru', 'admin');
