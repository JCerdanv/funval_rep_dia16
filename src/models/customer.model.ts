// src/models/customer.model.ts
import pool from '../config/db.js';

export interface Customer {
  id?: number;    name: string;
  ecorreo: string;  phone_number?: string;
  eliminado?: boolean;
}

export const getAllCustomer = async (name?: string, limit: number = 10): Promise<Customer[]> => {
  const queryValues: any[] = [];
  let queryText = 'SELECT * FROM customers WHERE eliminado = false';

  if (name) {
    queryValues.push(`%${name}%`);
    queryText += ` AND name ILIKE $${queryValues.length}`;
  }

  queryText += ' ORDER BY id ASC';

  queryValues.push(limit);
  queryText += ` LIMIT $${queryValues.length}`;

  const result = await pool.query<Customer>(queryText, queryValues);
  return result.rows;
};

export const getCustomerById = async (id: number): Promise<Customer | null> => {
  const result = await pool.query<Customer>('SELECT * FROM customers WHERE id = $1 AND eliminado = false', [id]);
  return result.rows.length > 0 ? result.rows[0]! : null;
};

export const insertCustomer = async (name: string, ecorreo: string, phone_number?: string): Promise<Customer> => {
  const result = await pool.query<Customer>(
    'INSERT INTO customers (name, ecorreo, phone_number) VALUES ($1, $2, $3) RETURNING *',
    [name, ecorreo, phone_number]
  );
  return result.rows[0]!;
};

export const updateCustomer = async (id: number, name: string, ecorreo: string, phone_number?: string): Promise<Customer | null> => {
  const result = await pool.query<Customer>(
    'UPDATE customers SET name = $1, ecorreo = $2, phone_number = $3 WHERE id = $4 RETURNING *',
    [name, ecorreo, phone_number, id]
  );
  return result.rows.length > 0 ? result.rows[0]! : null;
};

export const deleteCustomer = async (id: number): Promise<Customer | null> => {
  // Implementación segura de Soft Delete basada en tu columna 'eliminado'
  const result = await pool.query<Customer>(
    'UPDATE customers SET eliminado = true WHERE id = $1 RETURNING *',
    [id]
  );
  return result.rows.length > 0 ? result.rows[0]! : null;
};
//fin - src/models/customer.model.ts