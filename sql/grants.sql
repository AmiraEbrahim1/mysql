-- Run this script from a MySQL client (mysql CLI, MySQL Workbench, etc.)
-- after logging in as an administrative user (e.g. root), with retail_store
-- already created (the Node app creates it automatically the first time it runs).

USE retail_store;

-- 14. Create a MySQL user named store_manager and grant SELECT, INSERT, UPDATE
--     on all tables of this database.
CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'ChangeThisPassword123!';
GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost';
FLUSH PRIVILEGES;

-- 15. Revoke the UPDATE permission from store_manager.
REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost';
FLUSH PRIVILEGES;

-- 16. Grant DELETE permission to store_manager, but only on the Sales table.
GRANT DELETE ON retail_store.Sales TO 'store_manager'@'localhost';
FLUSH PRIVILEGES;

-- Sanity check: see what store_manager actually ended up with.
SHOW GRANTS FOR 'store_manager'@'localhost';
