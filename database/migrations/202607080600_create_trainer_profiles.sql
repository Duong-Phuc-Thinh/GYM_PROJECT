CREATE TABLE IF NOT EXISTS trainer_profiles (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  user_id BIGINT UNSIGNED NOT NULL,
  trainer_code VARCHAR(50) NOT NULL,
  specialization VARCHAR(120) NOT NULL,
  experience_years INT UNSIGNED NOT NULL DEFAULT 0,
  biography TEXT NULL,
  certifications JSON NULL,
  hire_date DATE NULL,
  status ENUM('ACTIVE', 'INACTIVE', 'ON_LEAVE') NOT NULL DEFAULT 'ACTIVE',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_trainer_profiles_user_id (user_id),
  UNIQUE KEY uq_trainer_profiles_trainer_code (trainer_code),
  KEY idx_trainer_profiles_specialization (specialization),
  KEY idx_trainer_profiles_status (status),
  CONSTRAINT fk_trainer_profiles_user_id
    FOREIGN KEY (user_id)
    REFERENCES users(id)
    ON UPDATE CASCADE
    ON DELETE RESTRICT
);
