show DATABASES;
use mern_web_db;

CREATE TABLE departments (
    department_id INT PRIMARY KEY AUTO_INCREMENT,
    department_name VARCHAR(50) UNIQUE NOT NULL,
    location VARCHAR(50) NOT NULL
);

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) UNIQUE,
    city VARCHAR(50) NOT NULL,
    role ENUM('ADMIN', 'STAFF') DEFAULT 'STAFF',
    is_active BOOLEAN DEFAULT TRUE,
    department_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (department_id)
    REFERENCES departments(department_id)
);

INSERT INTO departments (department_id, department_name, location)
VALUES
(1, 'IT', 'Pune'),
(2, 'HR', 'Mumbai'),
(3, 'Finance', 'Nashik'),
(4, 'Marketing', 'Nagpur'),
(5, 'Sales', 'Kolhapur');

INSERT INTO users
(first_name, last_name, email, phone, city, role, department_id)
VALUES
('Rahul', 'Patil', 'rahul@example.com', '9000000001', 'Pune', 'ADMIN', 1),
('Priya', 'Sharma', 'priya@example.com', '9000000002', 'Mumbai', 'STAFF', 2),
('Amit', 'Deshmukh', 'amit@example.com', '9000000003', 'Pune', 'STAFF', 1),
('Sneha', 'Joshi', 'sneha@example.com', '9000000004', 'Nashik', 'STAFF', 3),
('Rohan', 'Shinde', 'rohan@example.com', '9000000005', 'Mumbai', 'ADMIN', 2),
('Neha', 'Pawar', 'neha@example.com', '9000000006', 'Pune', 'STAFF', 1),
('Akash', 'Kadam', 'akash@example.com', '9000000007', 'Nagpur', 'STAFF', 4),
('Pooja', 'Jadhav', 'pooja@example.com', '9000000008', 'Kolhapur', 'STAFF', 5),
('Aditya', 'More', 'aditya@example.com', '9000000009', 'Pune', 'STAFF', 1),
('Sakshi', 'Kulkarni', 'sakshi@example.com', '9000000010', 'Mumbai', 'ADMIN', 2);


select * from users;
select *from departments;

select first_name,last_name,email,phone 
from users;

select * 
from users
where city = "Pune";

SELECT *
FROM users
WHERE role = 'STAFF'
AND is_active = TRUE
AND city = 'Pune';

SELECT *
FROM users
WHERE city IN ('Mumbai', 'Nashik');

SELECT *
FROM users
ORDER BY first_name ASC;

SELECT *
FROM users
ORDER BY id DESC
LIMIT 5;

SELECT 
    u.first_name,
    u.last_name,
    d.department_name
FROM users u
INNER JOIN departments d
ON u.department_id = d.department_id;

SELECT 
    u.first_name,
    u.last_name,
    u.email
FROM users u
INNER JOIN departments d
ON u.department_id = d.department_id
WHERE d.department_name = 'IT';

SELECT 
    u.first_name,
    u.last_name,
    d.location
FROM users u
INNER JOIN departments d
ON u.department_id = d.department_id
WHERE d.location = 'Mumbai';

SELECT 
    u.first_name,
    u.last_name,
    d.department_name
FROM users u
INNER JOIN departments d
ON u.department_id = d.department_id
WHERE u.role = 'ADMIN';

SELECT 
    u.first_name,
    u.last_name,
    u.city,
    d.department_name
FROM users u
INNER JOIN departments d
ON u.department_id = d.department_id
WHERE u.city = 'Pune';

SELECT 
    u.*,
    d.department_name
FROM users u
INNER JOIN departments d
ON u.department_id = d.department_id
ORDER BY d.department_name ASC;