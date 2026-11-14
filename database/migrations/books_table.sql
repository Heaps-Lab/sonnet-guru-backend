-- Create books table
CREATE TABLE IF NOT EXISTS `books` (
  `id` varchar(36) NOT NULL,
  `bookName` varchar(255) NOT NULL,
  `authorName` varchar(255) NOT NULL,
  `price` decimal(10,2) DEFAULT NULL,
  `description` longtext DEFAULT NULL,
  `totalPages` int DEFAULT NULL,
  `publicationName` varchar(255) DEFAULT NULL,
  `whatsappNumber` varchar(20) NOT NULL DEFAULT '01821738855',
  `imageUrl` longtext NOT NULL,
  `createdBy` varchar(36) NOT NULL,
  `isActive` boolean DEFAULT true,
  `createdAt` timestamp DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` timestamp DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`createdBy`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  KEY `idx_books_authorname` (`authorName`),
  KEY `idx_books_bookname` (`bookName`),
  KEY `idx_books_createdby` (`createdBy`),
  KEY `idx_books_isactive` (`isActive`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
