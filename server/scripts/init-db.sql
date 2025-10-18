CREATE DATABASE IF NOT EXISTS videobelajar
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE videobelajar;

CREATE TABLE IF NOT EXISTS courses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  category VARCHAR(60) NOT NULL,
  excerpt TEXT,
  image VARCHAR(255),
  authorName VARCHAR(120),
  authorRole VARCHAR(120),
  price VARCHAR(40) DEFAULT 'Rp 0',
  rating DECIMAL(3,1) DEFAULT 0,
  reviews INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category)
);

-- contoh seed data (opsional)
INSERT INTO courses (title, category, excerpt, image, authorName, authorRole, price, rating, reviews) VALUES
('React Fundamentals','Teknologi','Pelajari komponen, props, state, dan hooks untuk membangun UI modern.','/images/react-fundamentals.jpg','Dimas Saputra','Frontend Engineer','Rp 250K',4.7,210),
('Python for Data Science','Teknologi','Numpy, Pandas, dan visualisasi data untuk analis pemula.','/images/python-data.jpg','Ayu Pratiwi','Data Scientist','Rp 350K',4.8,156);