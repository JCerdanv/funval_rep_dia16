CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description VARCHAR(100),
    price NUMERIC(10, 2) NOT NULL,
    cost NUMERIC(10, 2),
    stock INTEGER,
    eliminado BOOLEAN DEFAULT FALSE
);

SELECT * from products

INSERT INTO products (name, price, description, cost, stock) VALUES
('Hamburguesa Clasica', 8.50, 'Carne de res, queso, lechuga y tomate',3.99,99),
('Papas Fritas', 3.00, 'Papas crujientes con sal marina',4.23,99),
('Porcion de arroz', 9.50, 'Una porcion de blanco', 2.91, 99),
('Agua embotellada', 4.50, 'Agua medida personal', 1.18, 99),
('Arroz con pato', 60.00, 'Pato con arroz verde con alberjas verdes',14.47,20);

CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    ecorreo VARCHAR(150) NOT NULL UNIQUE,
    phone_number VARCHAR(20),
    eliminado BOOLEAN DEFAULT FALSE
);
INSERT INTO customers (name, ecorreo, phone_number) VALUES
('Alex Gomez',    'alex@yahoo.es',       '+51 930 123 456'),
('Bety Merino',   'beatriz@outlook.com', '+51 955 234 567'),
('Carlos Herrera','carlos@hotmail.com',  '+51 987 654 032'),
('Diana Vera',    'diana@gmail.com',     '+51 971 234 678'),
('Eduardo Tello', 'eduardo@yahoo.com',   '+51 992 345 678'),
('Pepe Llontop',  'fernando@bcp.com',    '+51 932 345 678'),
('Gabriel Garcia', 'gabriel@usat.edu.pe','+51 980 987 543');

CREATE TABLE sales (
    id SERIAL PRIMARY KEY,
    ticket VARCHAR(15) NOT NULL,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    total_amount DECIMAL(10,2) NOT NULL,
    customer_id INT NOT NULL,
    CONSTRAINT fk_sales_customers
        FOREIGN KEY (customer_id) 
        REFERENCES customers(id)
);

SELECT * from sales

INSERT INTO sales (ticket, date, total_amount, customer_id) VALUES
('B-0001', '2026-11-05', 11.50, 1),
('B-0002', '2026-11-06', 17.00, 3),
('B-0003', '2026-11-07', 23.00, 4),
('B-0004', '2026-11-08', 60.00, 2),
('B-0005', '2026-11-09',  4.50, 6),
('B-0006', '2026-11-10',120.00, 3);

CREATE TABLE sale_details (
    id SERIAL PRIMARY KEY,
    sale_id INT NOT NULL,
    product_id INT NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL,
    quantity INT NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,   
    CONSTRAINT fk_sale_details_sales
        FOREIGN KEY (sale_id) 
        REFERENCES sales(id) 
        ON DELETE CASCADE,        
    CONSTRAINT fk_sale_details_products
        FOREIGN KEY (product_id) 
        REFERENCES products(id)
        );
        
SELECT * from sale_details 

INSERT INTO sale_details 
(sale_id, product_id, unit_price, quantity, total_amount) VALUES
(1, 1,  8.50, 1,  8.50),
(1, 2,  3.00, 1,  3.00),
(2, 1,  8.50, 2,  17.00),
(3, 1,  8.50, 2,  17.00),
(3, 2,  3.00, 2,   6.00),
(4, 5, 60.00, 1,  60.00),
(5, 4,  4.50, 1,   4.50),
(6, 5, 60.00, 2, 120.00);