// (dia 19) src/models/sale.model.ts
import pool from '../config/db.js';

export interface SaleItemInput {
  product_id: number;   quantity: number;
  unit_price: number;
}

export interface CreateSaleInput {
  customer_id: number;
  ticket: string; // requerido por la estructura de tu base de datos
  items: SaleItemInput[];
}

export interface Sale {
  id: number;          ticket: string;
  date: string;        total_amount: number;
  customer_id: number; customer_name?: string; // Para el INNER JOIN
}

// 1. Obtener todas las ventas con el nombre del cliente
export const getAllSales = async (): Promise<Sale[]> => {
  const queryText = `
    SELECT s.id, s.ticket, s.date, s.total_amount, s.customer_id, c.name as customer_name
    FROM sales s
    INNER JOIN customers c ON s.customer_id = c.id
    ORDER BY s.id DESC
  `;
  const result = await pool.query<Sale>(queryText);
  return result.rows;
};

// 2. Obtener una venta por ID con el nombre del cliente
export const getSaleById = async (id: number): Promise<Sale | null> => {
  const queryText = `
    SELECT s.id, s.ticket, s.date, s.total_amount, s.customer_id, c.name as customer_name
    FROM sales s
    INNER JOIN customers c ON s.customer_id = c.id
    WHERE s.id = $1
  `;
  const result = await pool.query<Sale>(queryText, [id]);
  return result.rows.length > 0 ? result.rows[0]! : null;
};

// 3. Crear una venta con múltiples ítems mediante una transacción atómica (Reto Extra)
export const insertSaleWithDetails = async (saleData: CreateSaleInput): Promise<any> => {
  const { customer_id, ticket, items } = saleData;

  // Calcular el monto total acumulado de todos los items
  const totalAmount = items.reduce((acc, item) => acc + (item.quantity * item.unit_price), 0);

  // Obtener un cliente exclusivo del pool para mantener la sesión de la transacción
  const client = await pool.connect();

  try {
    // Iniciar Transacción
    await client.query('BEGIN');

    // Paso A: Insertar la cabecera en la tabla sales
    const saleQuery = `
      INSERT INTO sales (ticket, total_amount, customer_id) 
      VALUES ($1, $2, $3) 
      RETURNING id, ticket, date, total_amount, customer_id
    `;
    const saleResult = await client.query(saleQuery, [ticket, totalAmount, customer_id]);
    const newSale = saleResult.rows[0];
    const saleId = newSale.id;

    // Paso B: Insertar de forma iterativa cada registro en sale_details usando el saleId generado
    const insertedItems = [];
    const detailQuery = `
      INSERT INTO sale_details (sale_id, product_id, unit_price, quantity, total_amount)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id, product_id, unit_price, quantity, total_amount
    `;

    for (const item of items) {
      const itemTotal = item.quantity * item.unit_price;
      const detailResult = await client.query(detailQuery, [
        saleId,
        item.product_id,
        item.unit_price,
        item.quantity,
        itemTotal
      ]);
      insertedItems.push(detailResult.rows[0]);
    }

    // Si todo salió bien, confirmamos los cambios en la base de datos
    await client.query('COMMIT');

    // Retornamos la estructura completa estructurada
    return {
      ...newSale,
      items: insertedItems
    };

  } catch (error) {
    // Si ocurre cualquier error, cancelamos toda la operación para evitar datos huérfanos
    await client.query('ROLLBACK');
    throw error;
  } finally {
    // Liberar la conexión de vuelta al pool de conexiones siempre
    client.release();
  }
};

// fin - (dia 19) src/models/sale.model.ts
