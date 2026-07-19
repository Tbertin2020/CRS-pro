-- Child Right System (CRS) - MySQL schema
-- Run this once in phpMyAdmin or via: mysql -u root < schema.sql

DROP DATABASE IF EXISTS crs_db;
CREATE DATABASE crs_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE crs_db;

-- ---------- Locations ----------
CREATE TABLE provinces (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE districts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  province_id INT NOT NULL,
  name VARCHAR(80) NOT NULL,
  FOREIGN KEY (province_id) REFERENCES provinces(id) ON DELETE CASCADE,
  UNIQUE KEY (province_id, name)
) ENGINE=InnoDB;

CREATE TABLE sectors (
  id INT AUTO_INCREMENT PRIMARY KEY,
  district_id INT NOT NULL,
  name VARCHAR(80) NOT NULL,
  FOREIGN KEY (district_id) REFERENCES districts(id) ON DELETE CASCADE,
  UNIQUE KEY (district_id, name)
) ENGINE=InnoDB;

CREATE TABLE cells (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sector_id INT NOT NULL,
  name VARCHAR(80) NOT NULL,
  FOREIGN KEY (sector_id) REFERENCES sectors(id) ON DELETE CASCADE,
  UNIQUE KEY (sector_id, name)
) ENGINE=InnoDB;

-- ---------- Users (IZU / SIZU / Admin) ----------
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name   VARCHAR(120) NOT NULL,
  username    VARCHAR(60)  NOT NULL UNIQUE,
  email       VARCHAR(120) NOT NULL UNIQUE,
  phone       VARCHAR(30)  NULL,
  password_hash VARCHAR(255) NOT NULL,
  role        ENUM('admin','sizu','izu') NOT NULL DEFAULT 'izu',
  status      ENUM('pending','active','inactive') NOT NULL DEFAULT 'pending',
  sector_id   INT NULL,
  cell_id     INT NULL,
  created_at  DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sector_id) REFERENCES sectors(id) ON DELETE SET NULL,
  FOREIGN KEY (cell_id)   REFERENCES cells(id)   ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------- Children ----------
CREATE TABLE children (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  gender    ENUM('male','female') NOT NULL,
  date_of_birth DATE NULL,
  parent_name VARCHAR(120) NULL,
  parent_phone VARCHAR(30) NULL,
  address   VARCHAR(255) NULL,
  sector_id INT NULL,
  cell_id   INT NULL,
  created_by INT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sector_id) REFERENCES sectors(id) ON DELETE SET NULL,
  FOREIGN KEY (cell_id)   REFERENCES cells(id)   ON DELETE SET NULL,
  FOREIGN KEY (created_by) REFERENCES users(id)  ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ---------- Suspects ----------
CREATE TABLE suspects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  gender ENUM('male','female') NOT NULL,
  national_id VARCHAR(30) NULL,
  phone VARCHAR(30) NULL,
  address VARCHAR(255) NULL,
  relation_to_child VARCHAR(80) NULL,
  sector_id INT NULL,
  cell_id   INT NULL,
  created_by INT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sector_id) REFERENCES sectors(id) ON DELETE SET NULL,
  FOREIGN KEY (cell_id)   REFERENCES cells(id)   ON DELETE SET NULL,
  FOREIGN KEY (created_by) REFERENCES users(id)  ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ---------- Cases ----------
CREATE TABLE cases (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  category ENUM('physical_abuse','sexual_abuse','neglect','child_labor','early_marriage','denial_of_education','other') NOT NULL,
  description TEXT NOT NULL,
  occurred_on DATE NOT NULL,
  status ENUM('open','under_investigation','referred','closed') NOT NULL DEFAULT 'open',
  child_id INT NULL,
  suspect_id INT NULL,
  sector_id INT NOT NULL,
  cell_id   INT NOT NULL,
  created_by INT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (child_id)   REFERENCES children(id) ON DELETE SET NULL,
  FOREIGN KEY (suspect_id) REFERENCES suspects(id) ON DELETE SET NULL,
  FOREIGN KEY (sector_id)  REFERENCES sectors(id)  ON DELETE RESTRICT,
  FOREIGN KEY (cell_id)    REFERENCES cells(id)    ON DELETE RESTRICT,
  FOREIGN KEY (created_by) REFERENCES users(id)    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ---------- Reports (periodic summaries) ----------
CREATE TABLE reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  period_start DATE NOT NULL,
  period_end   DATE NOT NULL,
  summary TEXT NOT NULL,
  cases_count INT NOT NULL DEFAULT 0,
  sector_id INT NOT NULL,
  cell_id   INT NULL,
  created_by INT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (sector_id) REFERENCES sectors(id) ON DELETE RESTRICT,
  FOREIGN KEY (cell_id)   REFERENCES cells(id)   ON DELETE SET NULL,
  FOREIGN KEY (created_by) REFERENCES users(id)  ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ---------- Seed locations (small sample - extend as needed) ----------
INSERT INTO provinces (id, name) VALUES (1,'Kigali City'),(2,'Eastern'),(3,'Northern');

INSERT INTO districts (id, province_id, name) VALUES
  (1,1,'Gasabo'), (2,1,'Kicukiro'), (3,1,'Nyarugenge'),
  (4,2,'Rwamagana'), (5,3,'Musanze');

INSERT INTO sectors (id, district_id, name) VALUES
  (1,1,'Kimironko'), (2,1,'Remera'), (3,1,'Kacyiru'),
  (4,2,'Niboye'),    (5,2,'Gatenga'),
  (6,3,'Nyamirambo'),(7,3,'Gitega'),
  (8,4,'Kigabiro'),  (9,5,'Muhoza');

INSERT INTO cells (id, sector_id, name) VALUES
  (1,1,'Bibare'), (2,1,'Kibagabaga'), (3,1,'Nyagatovu'),
  (4,2,'Rukiri I'), (5,2,'Rukiri II'),
  (6,3,'Kamatamu'),(7,3,'Kamutwa'),
  (8,4,'Gatare'),  (9,4,'Niboye'),
  (10,5,'Karambo'),(11,5,'Nyanza'),
  (12,6,'Cyivugiza'),(13,6,'Mumena'),
  (14,7,'Akabahizi'),(15,7,'Kigarama'),
  (16,8,'Kabare'),(17,8,'Bicumbi'),
  (18,9,'Cyabararika'),(19,9,'Ruhengeri');

-- ---------- Seed admin (password: admin123) ----------
-- hash is bcrypt for 'admin123'
INSERT INTO users (full_name, username, email, password_hash, role, status)
VALUES ('System Administrator','admin','admin@crs.local',
  '$2b$10$C2bVgGm1BM6zAPbSdjliuOYPMqGN0G0U8SQL9dlOk8L1gH0cHGjTC',
  'admin','active');
