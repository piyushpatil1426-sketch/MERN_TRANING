-- MERN Web Database
-- Create a database named mern_web_db and select it for further operations.

CREATE DATABASE mern_web_db;

-- Use the newly created database.

USE mern_web_db;


--   Create a table named department with the following columns: Table 1: departments
-- Column Name           DataType            Constraints
-- department_id         INT         PRIMARY KEY, AUTO_INCREMENT
-- department_name       VARCHAR(50)        UNIQUE, NOT NULL
-- location              VARCHAR(50)             NOT NULL

create table department (department_id INT AUTO_INCREMENT PRIMARY KEY,
department_name VARCHAR(50) UNIQUE NOT NULL,
location VARCHAR(50) NOT NULL);

-- Create a table named USER with the following columns: Table 2: users
-- Table 2: users
-- Name        DataType                  Constraints
-- id                    INT                     PRIMARY KEY, AUTO_INCREMENT
-- first_name        VARCHAR(50)                NOT NULL
-- last_name         VARCHAR(50)                NOT NULL
-- email             VARCHAR(100)               UNIQUE, NOT NULL
-- phone             VARCHAR(15)                UNIQUE
-- city              VARCHAR(50)                NOT NULL
-- role              ENUM('ADMIN', 'STAFF')     DEFAULT 'STAFF'
-- is_active          BOOLEAN                    DEFAULT TRUE
-- department_id      INT                        FOREIGN KEY REFERENCES departments(department_id)
-- created_at         TIMESTAMP                  DEFAULT CURRENT_TIMESTAMP

CREATE TABLE user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(15) UNIQUE,
    city VARCHAR(50) NOT NULL,
    role ENUM('ADMIN', 'STAFF') DEFAULT 'STAFF',
    is_active BOOLEAN DEFAULT TRUE,
    department_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_department
        FOREIGN KEY (department_id)
        REFERENCES department(department_id)
);   


-- Insert the following records into both tables using multiple-row INSERT statements
-- Departments Table
-- department_id         department_name         location
--    1                     IT                   Pune
--    2                     HR                   Mumbai
--    3                     Finance              Nashik
--    4                     Marketing            Nagpur
--    5                      Sales               Kolhapur

INSERT INTO department(department_name,location) VALUES 
 ('IT','Pune')
 ,('HR','Mumbai')
 ,('Finance','Nashik')
 ,('Marketing','Nagpur')
 ,('Sales','Kolhapur');

-- user Table
-- FirstName      LastName     Email                 Phone         City       Role      DepartmentID
-- Rahul         Patil         rahul@example.com     9000000001    Pune      ADMIN          1    
-- Priya         Sharma        priya@example.com     9000000002    Mumbai    STAFF          2
-- Amit          Deshmukh      amit@example.com      9000000003    Pune      STAFF          1
-- Sneha         Joshi         sneha@example.com     9000000004    Nashik    STAFF          3
-- Rohan         Shinde        rohan@example.com     9000000005    Mumbai    ADMIN          2
-- Neha          Pawar         neha@example.com      9000000006    Pune      STAFF          1
-- Akash         Kadam         akash@example.com     9000000007    Nagpur    STAFF          4
-- Pooja         Jadhav        pooja@example.com     9000000008    Kolhapur  STAFF          5
-- Aditya        More          aditya@example.com    9000000009    Pune      STAFF          1
-- Sakshi        Kulkarni      sakshi@example.com    9000000010    Mumbai    ADMIN          2


INSERT INTO user(first_name,last_name,email,phone,city,role,department_id) VALUES 
('Rahul','Patil','rahul@example.com','9000000001','Pune','ADMIN',1),
('Priya','Sharma','priya@example.com','9000000002','Mumbai','STAFF',2),
('Amit','Deshmukh','amit@example.com','9000000003','Pune','STAFF',1),
('Sneha','Joshi','sneha@example.com','9000000004','Nashik','STAFF',3),
('Rohan','Shinde','rohan@example.com','9000000005','Mumbai','ADMIN',2),
('Neha','Pawar','neha@example.com','9000000006','Pune','STAFF',1),
('Akash','Kadam','akash@example.com','9000000007','Nagpur','STAFF',4),
('Pooja','Jadhav','pooja@example.com','9000000008','Kolhapur','STAFF',5),
('Aditya','More','aditya@example.com','9000000009','Pune','STAFF',1),
('Sakshi','Kulkarni','sakshi@example.com','9000000010','Mumbai','ADMIN',2);



-- Q3. Display all records from both the users and departments tables.
SELECT * FROM department;
SELECT * FROM user;


-- Q4. Display only the first name, last name, email and phone number of all users.
SELECT first_name,last_name,email,phone FROM USER;

-- Q5. Display all users belonging to Pune.
SELECT * FROM user WHERE city='Pune';

-- Q6. Display all active STAFF members belonging to Pune.
SELECT * FROM user WHERE city ='Pune' AND role='STAFF' AND is_active=TRUE;

-- Q7. Display all users belonging to either Mumbai or Nashik.
SELECT * FROM user WHERE city IN ('Mumbai','Nashik');

-- Q8. Display all users in ascending order of their first name.
SELECT * FROM user ORDER BY first_name;

-- Q9. Display the five most recently added users based on their ID.
SELECT * FROM user ORDER BY id DESC LIMIT 5;

-- Q10. Display the first name, last name and department name of all users along with their respective departments.
SELECT first_name, last_name ,department_name FROM user u INNER JOIN department d ON u.department_id=d.department_id;  

-- Q11. Display the first name, last name and email of all users working in the IT department.
SELECT first_name, last_name ,email FROM user INNER JOIN department d ON u.department_id=d.department_id WHERE department_name='IT';

-- Q12. Display the first name, last name and department location of all users working in departments located in Mumbai.
SELECT first_name, last_name ,location FROM user INNER JOIN department d ON u.department_id=d.department_id WHERE location='Mumbai';

-- Q13. Display the first name, last name and department name of all users having the ADMIN role along with their respective departments.
SELECT first_name, last_name ,department_name FROM user u INNER JOIN department d ON u.department_id=d.department_id WHERE role='Admin';  

-- Q14. Display the first name, last name, user city and department name of all users belonging to Pune.
SELECT first_name, last_name ,city FROM user u INNER JOIN department d ON u.department_id=d.department_id WHERE city='Pune';

-- Q15. Display all users along with their department names, sorted alphabetically by department name.
SELECT first_name, last_name ,department_name FROM user u INNER JOIN department d ON u.department_id=d.department_id ORDER BY department_name; 