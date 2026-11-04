-- Create database
CREATE DATABASE IF NOT EXISTS football_practice_db;

-- Select database
USE football_practice_db;

-- Create table
CREATE TABLE IF NOT EXISTS football_team (
    player_id INT AUTO_INCREMENT PRIMARY KEY,
    player_name VARCHAR(100),
    jersey_number INT,
    position VARCHAR(50)
);

-- Insert sample football players
INSERT INTO football_team (player_name, jersey_number, position)
VALUES
    ('Lionel Messi', 10, 'Forward'),
    ('Cristiano Ronaldo', 7, 'Forward'),
    ('Kylian Mbappe', 9, 'Forward'),
    ('Kevin De Bruyne', 17, 'Midfielder'),
    ('Luka Modric', 10, 'Midfielder'),
    ('Virgil van Dijk', 4, 'Defender'),
    ('Sergio Ramos', 15, 'Defender'),
    ('Alisson Becker', 1, 'Goalkeeper'),
    ('Erling Haaland', 9, 'Forward'),
    ('Jude Bellingham', 5, 'Midfielder');

-- Display all players
SELECT * FROM football_team;