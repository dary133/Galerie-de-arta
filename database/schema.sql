-- Art Gallery database
-- Stage 11: Authentication with JWT

SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS art_gallery
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE art_gallery;

DROP TABLE IF EXISTS artworks;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;

-- Users table

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  account_role ENUM('artist', 'customer') NOT NULL DEFAULT 'artist',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Artwork categories

CREATE TABLE categories (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

-- Artworks table

CREATE TABLE artworks (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  title VARCHAR(100) NOT NULL,
  sold BOOLEAN NOT NULL DEFAULT FALSE,
  artwork_type ENUM(
    'Painting',
    'Illustration',
    'Digital Art'
  ) NOT NULL DEFAULT 'Painting',
  image TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT fk_artworks_user
    FOREIGN KEY (user_id)
    REFERENCES users (id)
    ON DELETE CASCADE,

  CONSTRAINT fk_artworks_category
    FOREIGN KEY (categorie_id)
    REFERENCES categories (id)
    ON DELETE SET NULL,

  INDEX idx_artworks_user (user_id)
);

-- Initial categories

INSERT INTO categories (id, nume) VALUES
  (1, 'Landscape'),
  (2, 'Nature'),
  (3, 'Animals'),
  (4, 'Abstract'),
  (5, 'Fantasy');

-- Demo users
-- Password for both accounts: parola123

INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Daria', 'daria@artgallery.local',
   '$2b$10$t0vpBmulRpZr7raiXymRAu6q6ZzWAkJmB2TLheSc2e88E16LKVLDW'),

  (2, 'Mihai', 'mihai@artgallery.local',
   '$2b$10$t0vpBmulRpZr7raiXymRAu6q6ZzWAkJmB2TLheSc2e88E16LKVLDW');

-- Initial artworks
-- Initial artworks

INSERT INTO artworks
  (id, user_id, categorie_id, title, sold, artwork_type, image)
VALUES

  (1, 1, 1,
   'Sunset Landscape',
   FALSE, 'Painting',
   '/tablouri/sunset.png'),

  (2, 1, 2,
   'Silent Forest',
   TRUE, 'Painting',
   '/tablouri/forest.png'),

  (3, 1, 4,
   'Abstract Flowers',
   FALSE, 'Painting',
   '/tablouri/flowers.png'),

  (4, 1, 2,
   'Pink Blossoms',
   FALSE, 'Painting',
   '/tablouri/blossoms.png'),

  (5, 1, 5,
   'Forgotten Knight',
   FALSE, 'Painting',
   '/tablouri/knight.png'),

  (6, 1, 3,
   'Panther',
   FALSE, 'Illustration',
   '/tablouri/panther.png'),

  (7, 1, 3,
   'Gold Panther',
   FALSE, 'Painting',
   '/tablouri/gold-panther.png'),

  (8, 1, 2,
   'Tropical Bloom',
   FALSE, 'Painting',
   '/tablouri/bloom.png'),

  (9, 1, 2,
   'Whispering Woods',
   FALSE, 'Painting',
   '/tablouri/woods.png'),

  (10, 1, 5,
   'Mythical Forest',
   FALSE, 'Digital Art',
   '/tablouri/mythical.jpeg'),

  (11, 1, 1,
   'Sakura Mountain',
   FALSE, 'Digital Art',
   '/tablouri/sakura.jpeg'),

  (12, 1, 1,
   'Coastal Path',
   FALSE, 'Digital Art',
   '/tablouri/beach.jpeg'),

  (13, 2, 3,
   'Pink Panther',
   FALSE, 'Painting',
   '/tablouri/pink_panther.png'),

  (14, 2, 5,
   'Christmas Underwater',
   FALSE, 'Painting',
   '/tablouri/christmas_underwater.png');