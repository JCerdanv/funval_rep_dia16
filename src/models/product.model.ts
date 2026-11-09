// (dia 17) src/models/product.model.ts
import pool from '../config/db.js';

export interface Product {
  id?: number;           name: string;
  description: string;   price: number;
}

export const getAllProducts = async (
  maxPrice?: number,  page: number = 1,  limit: number = 10  
): Promise<Product[]> => {
  const queryValues: any[] = [];
  let queryText = 'SELECT * FROM products';
  
  // 1. Filtro dinámico maxPrice
  if (maxPrice !== undefined) { queryValues.push(maxPrice);
     queryText += ` WHERE price <= $${queryValues.length}`; }

  queryText += ' ORDER BY id ASC'; // 2. Ordenamiento obligatorio para mantener consistencia en paginación

  const offset = (page - 1) * limit; // 3. Cálculo matemático de Paginación (OFFSET)
  
  queryValues.push(limit);   queryText += ` LIMIT $${queryValues.length}`;
  
  queryValues.push(offset);  queryText += ` OFFSET $${queryValues.length}`;

  const result = await pool.query<Product>(queryText, queryValues);
  return result.rows;
};


// export const getAllProducts = async (): Promise<Product[]> => {
//  // Especificamos <Product> en el query
//  const result = await pool.query<Product>('SELECT * FROM products ORDER BY id ASC');
//  return result.rows;
// };

export const getProductById = async (id: number): Promise<Product | null> => {
  const result = await pool.query<Product>('SELECT * FROM products WHERE id = $1', [id]);
  return result.rows.length > 0 ? result.rows[0]! : null;
};

export const insertProduct = async (
  name: string, description: string, price: number): Promise<Product> => {
  const result = await pool.query(
    'INSERT INTO products (name, description, price) VALUES ($1, $2, $3) RETURNING *',
    [name, description, price]
  );
  return result.rows[0];
};

export const updateProduct = async (
  id: number, name: string, description: string, price: number
   ): Promise<Product | null> => {
  const result = await pool.query(
    'UPDATE products SET name = $1, description = $2, price = $3 WHERE id = $4 RETURNING *',
    [name, description, price, id]
  );
  return result.rows.length > 0 ? result.rows[0] : null;
};

export const deleteProduct = async (id: number): Promise<Product | null> => {
  const result = await pool.query(
    'DELETE FROM products WHERE id = $1 RETURNING *',
    [id]
  );
  return result.rows.length > 0 ? result.rows[0] : null;
};


// fin - src/models/product.model.ts
