#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('====================================');
console.log('Mosaic Services LLC - Build Script');
console.log('Creating XAMPP-ready deployment...');
console.log('====================================\n');

// Build the React application
console.log('Building React application...');
try {
  execSync('npm run build', { stdio: 'inherit' });
} catch (error) {
  console.error('Build failed:', error.message);
  process.exit(1);
}

// Create deployment directory
const deployDir = path.join(__dirname, 'xampp-deployment');
if (fs.existsSync(deployDir)) {
  fs.rmSync(deployDir, { recursive: true, force: true });
}
fs.mkdirSync(deployDir, { recursive: true });

// Copy built files
console.log('Copying built files...');
const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
  copyRecursive(distDir, deployDir);
}

// Copy public assets
console.log('Copying public assets...');
const publicDir = path.join(__dirname, 'client', 'public');
if (fs.existsSync(publicDir)) {
  copyRecursive(publicDir, path.join(deployDir, 'public'));
}

// Create PHP API files
console.log('Creating PHP API endpoints...');
createPHPFiles(deployDir);

// Create database setup
console.log('Creating database setup...');
createDatabaseSetup(deployDir);

// Create deployment script
console.log('Creating deployment script...');
createDeploymentScript(deployDir);

console.log('\n====================================');
console.log('Build Complete!');
console.log('====================================');
console.log(`\nDeployment files created in: ${deployDir}`);
console.log('\nTo deploy to XAMPP:');
console.log('1. Copy xampp-deployment folder contents to C:\\xampp\\htdocs\\mosaic-services\\');
console.log('2. Import database_setup.sql in phpMyAdmin');
console.log('3. Visit http://localhost/mosaic-services');

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach(item => {
      copyRecursive(path.join(src, item), path.join(dest, item));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

function createPHPFiles(deployDir) {
  const apiDir = path.join(deployDir, 'api');
  fs.mkdirSync(apiDir, { recursive: true });

  // Database config
  const configPHP = `<?php
// Database configuration for XAMPP MySQL
$host = 'localhost';
$dbname = 'mosaic_services';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}
?>`;

  fs.writeFileSync(path.join(apiDir, 'config.php'), configPHP);

  // Gallery API
  const galleryPHP = `<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    $stmt = $pdo->query("SELECT * FROM gallery_projects ORDER BY created_at DESC");
    $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($projects);
} elseif ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    $stmt = $pdo->prepare("INSERT INTO gallery_projects (title, description, category, before_image_url, after_image_url) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([$input['title'], $input['description'], $input['category'], $input['beforeImageUrl'], $input['afterImageUrl']]);
    
    echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
}
?>`;

  fs.writeFileSync(path.join(apiDir, 'gallery.php'), galleryPHP);

  // Contact API
  const contactPHP = `<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    $stmt = $pdo->prepare("INSERT INTO contact_submissions (name, email, phone, message) VALUES (?, ?, ?, ?)");
    $stmt->execute([$input['name'], $input['email'], $input['phone'], $input['message']]);
    
    echo json_encode(['success' => true]);
} elseif ($_SERVER['REQUEST_METHOD'] == 'GET') {
    $stmt = $pdo->query("SELECT * FROM contact_submissions ORDER BY created_at DESC");
    $submissions = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($submissions);
}
?>`;

  fs.writeFileSync(path.join(apiDir, 'contact.php'), contactPHP);

  // Upload handler
  const uploadPHP = `<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $uploadDir = '../uploads/';
    if (!file_exists($uploadDir)) {
        mkdir($uploadDir, 0777, true);
    }
    
    $responses = [];
    
    foreach ($_FILES as $key => $file) {
        if ($file['error'] === UPLOAD_ERR_OK) {
            $fileName = time() . '_' . $file['name'];
            $filePath = $uploadDir . $fileName;
            
            if (move_uploaded_file($file['tmp_name'], $filePath)) {
                $responses[$key] = '/uploads/' . $fileName;
            } else {
                $responses[$key] = null;
            }
        }
    }
    
    echo json_encode($responses);
}
?>`;

  fs.writeFileSync(path.join(apiDir, 'upload.php'), uploadPHP);

  // .htaccess for clean URLs
  const htaccess = `RewriteEngine On

# Handle API routes
RewriteRule ^api/gallery$ api/gallery.php [L]
RewriteRule ^api/contact$ api/contact.php [L]
RewriteRule ^api/upload$ api/upload.php [L]

# Handle React Router - send all non-file requests to index.html
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . index.html [L]

# Enable CORS
Header always set Access-Control-Allow-Origin "*"
Header always set Access-Control-Allow-Methods "GET, POST, OPTIONS, DELETE, PUT"
Header always set Access-Control-Allow-Headers "Content-Type, Authorization"`;

  fs.writeFileSync(path.join(deployDir, '.htaccess'), htaccess);
}

function createDatabaseSetup(deployDir) {
  const setupSQL = `-- Mosaic Services LLC Database Setup for XAMPP MySQL
-- Run this in phpMyAdmin

CREATE DATABASE IF NOT EXISTS mosaic_services;
USE mosaic_services;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Contact submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Gallery projects table
CREATE TABLE IF NOT EXISTS gallery_projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    before_image_url VARCHAR(500),
    after_image_url VARCHAR(500),
    video_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert default admin user (password: mosaic2024admin)
INSERT INTO users (username, password_hash) VALUES 
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi') 
ON DUPLICATE KEY UPDATE username=username;

-- Insert sample gallery projects
INSERT INTO gallery_projects (title, description, category, before_image_url, after_image_url) VALUES
('Kitchen Cabinet Repair & Refinishing', 'Complete cabinet door repair, sanding, and professional refinishing with new hardware installation.', 'repairs', '/public/images/IMG_0384_1749272789870.jpeg', '/public/images/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749272789869.jpeg'),
('Bathroom Fixture Installation', 'Professional bathroom fixture installation with tile work and finishing touches.', 'installation', '/public/images/f33538b5-6e57-4ca1-9c54-39fbddbbbf88_1749272789870.jpeg', '/public/images/a0a7a0d0-5f4b-4638-9b96-7a463277ab4e_1749290608963.jpeg')
ON DUPLICATE KEY UPDATE title=title;`;

  fs.writeFileSync(path.join(deployDir, 'database_setup.sql'), setupSQL);
}

function createDeploymentScript(deployDir) {
  const deployBat = `@echo off
REM Mosaic Services LLC - XAMPP Quick Deploy
REM Copy this script to C:\\xampp\\htdocs\\ and run it

echo ====================================
echo Mosaic Services LLC - Quick Deploy
echo ====================================

set TARGET_DIR=C:\\xampp\\htdocs\\mosaic-services
set SOURCE_DIR=%~dp0

if exist "%TARGET_DIR%" (
    echo Removing existing installation...
    rmdir /s /q "%TARGET_DIR%"
)

echo Creating directory...
mkdir "%TARGET_DIR%"

echo Copying files...
xcopy "%SOURCE_DIR%*" "%TARGET_DIR%\\" /E /I /Y

echo.
echo ====================================
echo Deployment Complete!
echo ====================================
echo.
echo Next steps:
echo 1. Import database_setup.sql in phpMyAdmin
echo 2. Visit: http://localhost/mosaic-services
echo 3. Admin: http://localhost/mosaic-services/admin
echo.
pause`;

  fs.writeFileSync(path.join(deployDir, 'quick-deploy.bat'), deployBat);

  const readmeMD = `# Mosaic Services LLC - XAMPP Deployment

## Quick Start
1. Copy all files to C:\\xampp\\htdocs\\mosaic-services\\
2. Import \`database_setup.sql\` in phpMyAdmin
3. Visit http://localhost/mosaic-services

## Admin Access
- URL: http://localhost/mosaic-services/admin
- Password: mosaic2024admin

## Features
- Professional handyman website
- Gallery with before/after photos
- Contact form with database storage
- Admin dashboard for project management
- Stone entrance background design
- Fully responsive mobile-first design

## Requirements
- XAMPP 3.3.0 or later
- PHP 7.4+
- MySQL 5.7+
- Apache with mod_rewrite enabled

## File Structure
\`\`\`
C:\\xampp\\htdocs\\mosaic-services\\
├── index.html              (Main page)
├── assets/                 (CSS, JS, images)
├── public/                 (Static files)
├── api/                    (PHP endpoints)
├── uploads/                (User uploads)
├── database_setup.sql      (Database schema)
└── .htaccess              (URL rewriting)
\`\`\`

## Troubleshooting
- Enable mod_rewrite in Apache
- Check PHP error logs if API fails
- Verify database connection in api/config.php
- Ensure uploads directory is writable`;

  fs.writeFileSync(path.join(deployDir, 'README.md'), readmeMD);
}
</invoke>