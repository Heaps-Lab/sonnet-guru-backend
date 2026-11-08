-- Create module_sheets table if it doesn't exist
CREATE TABLE IF NOT EXISTS module_sheets (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  moduleId VARCHAR(36) NOT NULL,
  title VARCHAR(500) NOT NULL,
  description TEXT NULL,
  fileName VARCHAR(1000) NOT NULL,
  fileUrl VARCHAR(1000) NOT NULL,
  isDownloadable BOOLEAN DEFAULT TRUE,
  isActive BOOLEAN DEFAULT TRUE,
  fileSize BIGINT NOT NULL,
  mimeType VARCHAR(50) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_sheets_module (moduleId),
  CONSTRAINT fk_sheets_module FOREIGN KEY (moduleId) REFERENCES modules(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create module_videos table if it doesn't exist  
CREATE TABLE IF NOT EXISTS videos (
  id VARCHAR(36) NOT NULL PRIMARY KEY,
  moduleId VARCHAR(36) NOT NULL,
  title VARCHAR(500) NOT NULL,
  description TEXT NULL,
  fileName VARCHAR(1000) NOT NULL,
  videoUrl VARCHAR(1000) NOT NULL,
  hlsPlaylistUrl VARCHAR(1000) NULL,
  duration INT NOT NULL DEFAULT 0,
  sequenceNumber INT NOT NULL,
  isDownloadable BOOLEAN DEFAULT TRUE,
  isActive BOOLEAN DEFAULT TRUE,
  fileSize BIGINT NOT NULL,
  mimeType VARCHAR(50) NOT NULL,
  status ENUM('uploading', 'processing', 'ready', 'failed') DEFAULT 'uploading',
  processingError TEXT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_videos_module_sequence (moduleId, sequenceNumber),
  INDEX idx_videos_status (status),
  CONSTRAINT fk_videos_module FOREIGN KEY (moduleId) REFERENCES modules(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
