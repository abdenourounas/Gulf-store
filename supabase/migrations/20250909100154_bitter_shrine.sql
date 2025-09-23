/*
  # GulfMart E-commerce Database Schema
  
  This SQL file contains the complete database structure for the GulfMart affiliate e-commerce website.
  
  ## Tables Included:
  1. products - Store product information
  2. categories - Product categories
  3. admin_users - Admin authentication
  4. flash_sales - Flash sale configurations
  5. settings - Site-wide settings
*/

-- Create database (MySQL)
CREATE DATABASE IF NOT EXISTS gulfmart CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gulfmart;

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    name_ar VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    description_ar TEXT,
    image_url VARCHAR(500),
    is_active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    name_ar VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    description_ar TEXT NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    discount_percentage INT DEFAULT 0,
    image_url VARCHAR(500) NOT NULL,
    affiliate_link VARCHAR(1000) NOT NULL,
    category_id INT,
    sku VARCHAR(50) UNIQUE,
    is_active BOOLEAN DEFAULT TRUE,
    is_featured BOOLEAN DEFAULT FALSE,
    meta_title VARCHAR(200),
    meta_description VARCHAR(300),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    INDEX idx_category (category_id),
    INDEX idx_active (is_active),
    INDEX idx_featured (is_featured),
    INDEX idx_created (created_at)
);

-- Flash sales table
CREATE TABLE IF NOT EXISTS flash_sales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    start_date DATETIME NOT NULL,
    end_date DATETIME NOT NULL,
    flash_price DECIMAL(10,2),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_product (product_id),
    INDEX idx_dates (start_date, end_date),
    INDEX idx_active (is_active)
);

-- Admin users table
CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    role ENUM('super_admin', 'admin', 'editor') DEFAULT 'admin',
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_username (username),
    INDEX idx_active (is_active)
);

-- Site settings table
CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    setting_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string',
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_key (setting_key)
);

-- Insert default categories
INSERT INTO categories (name, name_ar, slug, description, description_ar) VALUES
('Electronics', 'الإلكترونيات', 'electronics', 'Latest electronic devices and gadgets', 'أحدث الأجهزة الإلكترونية والتقنيات'),
('Fashion', 'الأزياء', 'fashion', 'Trendy clothing and accessories', 'الملابس والإكسسوارات العصرية'),
('Home & Kitchen', 'المنزل والمطبخ', 'home-kitchen', 'Home appliances and kitchen essentials', 'أجهزة المنزل وأساسيات المطبخ'),
('Beauty', 'الجمال', 'beauty', 'Beauty products and cosmetics', 'منتجات الجمال ومستحضرات التجميل'),
('Sports', 'الرياضة', 'sports', 'Sports equipment and fitness gear', 'معدات رياضية وأدوات اللياقة البدنية');

-- Insert default admin user (password: gulf2025)
INSERT INTO admin_users (username, password_hash, email, full_name, role) VALUES
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin@gulfmart.com', 'System Administrator', 'super_admin');

-- Insert sample products
INSERT INTO products (name, name_ar, description, description_ar, price, discount_percentage, image_url, affiliate_link, category_id, sku, is_featured) VALUES
('Wireless Bluetooth Headphones', 'سماعات بلوتوث لاسلكية', 'Premium quality wireless headphones with noise cancellation', 'سماعات لاسلكية عالية الجودة مع إلغاء الضوضاء', 299.00, 20, 'https://images.pexels.com/photos/3394659/pexels-photo-3394659.jpeg', 'https://aliexpress.com/item/headphones', 1, 'WBH001', TRUE),
('Smart Fitness Watch', 'ساعة ذكية للرياضة', 'Track your fitness goals with this advanced smartwatch', 'تتبع أهدافك الرياضية مع هذه الساعة الذكية المتطورة', 599.00, 15, 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg', 'https://aliexpress.com/item/smartwatch', 5, 'SFW001', TRUE),
('Elegant Designer Dress', 'فستان أنيق من تصميم مميز', 'Beautiful evening dress perfect for special occasions', 'فستان مسائي جميل مثالي للمناسبات الخاصة', 450.00, 25, 'https://images.pexels.com/photos/985635/pexels-photo-985635.jpeg', 'https://aliexpress.com/item/dress', 2, 'EDD001', TRUE),
('Luxury Skincare Set', 'مجموعة العناية بالبشرة الفاخرة', 'Complete skincare routine with premium ingredients', 'روتين كامل للعناية بالبشرة بمكونات فاخرة', 199.00, 30, 'https://images.pexels.com/photos/3785147/pexels-photo-3785147.jpeg', 'https://aliexpress.com/item/skincare', 4, 'LSS001', FALSE),
('Modern Coffee Maker', 'آلة صنع القهوة العصرية', 'Brew the perfect cup of coffee every morning', 'اصنع الكوب المثالي من القهوة كل صباح', 799.00, 10, 'https://images.pexels.com/photos/4226796/pexels-photo-4226796.jpeg', 'https://aliexpress.com/item/coffee-maker', 3, 'MCM001', FALSE);

-- Insert flash sales
INSERT INTO flash_sales (product_id, start_date, end_date, flash_price, is_active) VALUES
(1, NOW(), DATE_ADD(NOW(), INTERVAL 1 DAY), 239.20, TRUE),
(3, NOW(), DATE_ADD(NOW(), INTERVAL 12 HOUR), 337.50, TRUE);

-- Insert default settings
INSERT INTO settings (setting_key, setting_value, setting_type, description) VALUES
('site_name', 'GulfMart', 'string', 'Website name'),
('default_currency', 'SAR', 'string', 'Default currency'),
('default_country', 'Saudi Arabia', 'string', 'Default country'),
('default_language', 'ar', 'string', 'Default language'),
('enable_flash_sales', '1', 'boolean', 'Enable flash sales feature'),
('max_discount_percentage', '50', 'number', 'Maximum allowed discount percentage'),
('site_description', 'Your premier destination for online shopping in the Gulf region', 'string', 'Site meta description'),
('contact_email', 'support@gulfmart.com', 'string', 'Contact email address'),
('social_facebook', '#', 'string', 'Facebook page URL'),
('social_twitter', '#', 'string', 'Twitter profile URL'),
('social_instagram', '#', 'string', 'Instagram profile URL'),
('social_youtube', '#', 'string', 'YouTube channel URL');

-- Create views for easier data retrieval
CREATE VIEW active_products AS
SELECT 
    p.*,
    c.name as category_name,
    c.name_ar as category_name_ar,
    CASE 
        WHEN fs.id IS NOT NULL AND fs.is_active = 1 AND NOW() BETWEEN fs.start_date AND fs.end_date 
        THEN fs.flash_price 
        ELSE p.price - (p.price * p.discount_percentage / 100)
    END as final_price,
    CASE 
        WHEN fs.id IS NOT NULL AND fs.is_active = 1 AND NOW() BETWEEN fs.start_date AND fs.end_date 
        THEN TRUE 
        ELSE FALSE 
    END as is_flash_sale,
    fs.end_date as flash_sale_end
FROM products p
LEFT JOIN categories c ON p.category_id = c.id
LEFT JOIN flash_sales fs ON p.id = fs.product_id 
    AND fs.is_active = 1 
    AND NOW() BETWEEN fs.start_date AND fs.end_date
WHERE p.is_active = 1;

-- Create indexes for better performance
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_discount ON products(discount_percentage);
CREATE INDEX idx_flash_sales_dates ON flash_sales(start_date, end_date);

-- Add triggers for automatic timestamp updates
DELIMITER //

CREATE TRIGGER products_updated_at 
BEFORE UPDATE ON products 
FOR EACH ROW 
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END//

CREATE TRIGGER categories_updated_at 
BEFORE UPDATE ON categories 
FOR EACH ROW 
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END//

CREATE TRIGGER admin_users_updated_at 
BEFORE UPDATE ON admin_users 
FOR EACH ROW 
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END//

CREATE TRIGGER settings_updated_at 
BEFORE UPDATE ON settings 
FOR EACH ROW 
BEGIN
    SET NEW.updated_at = CURRENT_TIMESTAMP;
END//

DELIMITER ;

-- Grant permissions (adjust as needed for your setup)
-- GRANT SELECT, INSERT, UPDATE, DELETE ON gulfmart.* TO 'gulfmart_user'@'localhost' IDENTIFIED BY 'secure_password';
-- FLUSH PRIVILEGES;