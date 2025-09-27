CREATE TABLE IF NOT EXISTS farm_state (
    id INT AUTO_INCREMENT PRIMARY KEY,
    module VARCHAR(50) NOT NULL,     -- greenhouse hoặc barn
    action VARCHAR(50) NOT NULL,     -- tên hành động gần nhất
    health INT DEFAULT 100,
    water_level INT DEFAULT 100,
    feed_level INT DEFAULT 100,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
