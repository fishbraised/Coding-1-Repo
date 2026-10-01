CREATE DATABASE goodreads_db;
USE goodreads_db;
SHOW DATABASES;

CREATE TABLE authors (
	author_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL
);
SHOW TABLES;
DESCRIBE authors;

INSERT INTO authors (name)
VALUES
("J.K. Rowling"),
("George Orwell"),
("J.R.R. Tolkien"),
("Stephen King"),
("Agatha Christie");

SELECT *
FROM authors;


CREATE TABLE books (
	book_id INT PRIMARY KEY AUTO_INCREMENT,
	title VARCHAR(250) NOT NULL,
    rating DECIMAL(2,1) DEFAULT 0,
    ratings_count INT DEFAULT 0,
    reviews_count INT DEFAULT 0,
    description TEXT,
    pages_count INT,
    date_of_publication DATE,
    language VARCHAR(50),
    price DECIMAL(10,2),
    available_at VARCHAR(250),
	author_id INT NOT NULL,
    
    FOREIGN KEY (author_id)
    REFERENCES authors (author_id)
);
SHOW TABLES;
DESCRIBE books;

INSERT INTO books
(title, author_id, rating, ratings_count, reviews_count, description, pages_count, date_of_publication, language, price, available_at)
VALUES
(
    'Harry Potter and the Philosopher''s Stone',
    1,
    4.8,
    1200000,
    85000,
    'A young wizard begins his journey at Hogwarts.',
    320,
    '1997-06-26',
    'English',
    18.99,
    'Amazon'
),
(
    '1984',
    2,
    4.7,
    900000,
    60000,
    'A dystopian novel about surveillance and control.',
    328,
    '1949-06-08',
    'English',
    14.99,
    'Amazon'
),
(
    'The Hobbit',
    3,
    4.8,
    1000000,
    70000,
    'Bilbo Baggins goes on an unexpected adventure.',
    310,
    '1937-09-21',
    'English',
    16.99,
    'Amazon'
);

SELECT *
FROM books
WHERE author_id = 1;



CREATE TABLE users (
	user_id INT PRIMARY KEY AUTO_INCREMENT,
	username VARCHAR(100) NOT NULL UNIQUE,
	name VARCHAR(100) NOT NULL, 
	password VARCHAR(255) NOT NULL, 
	gender VARCHAR(20) NOT NULL, 
	location VARCHAR(100) NOT NULL
);
USE goodreads_db;
SHOW TABLES;
DESCRIBE users;

INSERT INTO users (
    username,
    name,
    password,
    gender,
    location
)
VALUES
(
    'john123',
    'John Doe',
    'password123',
    'Male',
    'New York'
),
(
    'emma456',
    'Emma Watson',
    'emma@123',
    'Female',
    'London'
),
(
    'alex789',
    'Alex Smith',
    'alex@123',
    'Male',
    'Toronto'
);

SELECT *
FROM users;

