-- Add new fields to books table
-- Run this on your VPS to update the existing table

ALTER TABLE books 
ADD COLUMN description longtext DEFAULT NULL AFTER price,
ADD COLUMN totalPages int DEFAULT NULL AFTER description,
ADD COLUMN publicationName varchar(255) DEFAULT NULL AFTER totalPages,
MODIFY whatsappNumber varchar(20) NOT NULL DEFAULT '01821738855';

-- Verify the changes
DESCRIBE books;
