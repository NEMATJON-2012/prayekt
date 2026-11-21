-- psql (shop_db=>)
CREATE TABLE test_items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    price NUMERIC(10, 2) NOT NULL
);

-- psql
INSERT INTO test_items (name, price) VALUES ('Olma', 12000);
INSERT INTO test_items (name, price)
VALUES ('Nok', 25000), ('Uzum', 18000)
RETURNING *;

-- psql
SELECT * FROM test_items;
SELECT * FROM test_items WHERE id = 1;
SELECT name, price FROM test_items WHERE price < 20000 ORDER BY price;
SELECT * FROM test_items LIMIT 2 OFFSET 0;

-- psql
UPDATE test_items
SET name = 'Qizil olma', price = 13500
WHERE id = 1;

-- psql
DELETE FROM test_items WHERE id = 2;
SELECT COUNT(*) FROM test_items;
