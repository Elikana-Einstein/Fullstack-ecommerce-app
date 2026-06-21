import { pool } from './db.js';

/**
 * MySQL / MariaDB version of the schema (for XAMPP).
 *
 * Two changes beyond straightforward syntax swaps, both required for this to
 * actually work rather than just "parse without error":
 *
 * 1. Foreign keys are now explicit `FOREIGN KEY (...) REFERENCES ...` clauses.
 *    MySQL accepts an inline `col INT REFERENCES other(id)` on a column
 *    definition, but silently does NOT create or enforce a constraint from it —
 *    it's valid syntax with no effect, which is an easy way to end up with
 *    "foreign keys" that don't actually protect anything.
 * 2. Each CREATE TABLE runs as its own statement in a loop instead of one
 *    multi-statement string. mysql2's pool.query() rejects multiple
 *    semicolon-separated statements unless the pool was created with
 *    `multipleStatements: true` — and that flag is generally best avoided since
 *    it also changes how query input gets parsed elsewhere in the app.
 *
 * Also added: ENGINE=InnoDB on every table (required for foreign keys and CHECK
 * constraints to actually be enforced — MyISAM ignores both), and an explicit
 * utf8mb4 charset/collation (XAMPP's default has historically been a 3-byte
 * utf8/latin1 charset, which silently mangles emoji and some non-Latin text).
 *
 * Note: CHECK constraints need MySQL 8.0.16+ or MariaDB 10.2.7+. Recent XAMPP
 * bundles satisfy this, but worth checking your version (`SELECT VERSION();`)
 * if a CHECK clause throws an error.
 */

const statements = [
  // 1. CUSTOMERS
  `CREATE TABLE IF NOT EXISTS customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

  // 2. ITEMS (PRODUCTS)
  `CREATE TABLE IF NOT EXISTS items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    image TEXT,
    price DECIMAL(10,2) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    sub_category VARCHAR(100),
    discount DECIMAL(5,2) DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

  // 3. THUMBNAILS
  `CREATE TABLE IF NOT EXISTS thumbnails (
    id INT AUTO_INCREMENT PRIMARY KEY,
    item_id INT,
    image TEXT NOT NULL,
    FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

  // 4. ITEM DETAILS (INVENTORY)
  `CREATE TABLE IF NOT EXISTS item_details (
    id INT AUTO_INCREMENT PRIMARY KEY,item_details
    item_id INT,
    item_size VARCHAR(20),
    stock_size INT DEFAULT 0,
    CONSTRAINT unique_item_size UNIQUE (item_id, item_size),
    FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

  // 5. CART
  `CREATE TABLE IF NOT EXISTS cart (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    item_id INT,
    quantity INT NOT NULL CHECK (quantity > 0),
    price DECIMAL(10,2) NOT NULL,
    size VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_customer_cart_item UNIQUE (customer_id, item_id, size),
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

  // 6. CUSTOMER DETAILS (SHIPPING INFO)
  `CREATE TABLE IF NOT EXISTS customer_details (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    phone_no VARCHAR(20),
    street_address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    zip_code VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

  // 7. ORDERS
  `CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    customer_details_id INT,
    total_price DECIMAL(10,2) NOT NULL,
    order_status VARCHAR(50) DEFAULT 'pending'
      CHECK (order_status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE SET NULL,
    FOREIGN KEY (customer_details_id) REFERENCES customer_details(id) ON DELETE SET NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,

  // 8. ORDER ITEMS (LINE ITEMS)
  `CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    item_id INT DEFAULT NULL,
    quantity INT NOT NULL CHECK (quantity > 0),
    price_at_purchase DECIMAL(10,2) NOT NULL,
    size VARCHAR(20),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE SET NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
];

const createTables = async () => {
  try {
    for (const sql of statements) {
      await pool.query(sql);
    }
    console.log('Production database schema initialized successfully.');
  } catch (error) {
    console.error('Error creating database tables:', error);
  }
};

export default createTables;