// (dia 20) src/controllers/sale.controller.ts
import { Request, Response } from 'express';
import * as saleModel from '../models/sale.model.js';

export const getSales = async (req: Request, res: Response): Promise<void> => {
  /* #swagger.tags = ['Sales']
     #swagger.summary = 'Obtener todas las ventas con los nombres de los clientes' */
  try {
    const sales = await saleModel.getAllSales();
    res.json(sales);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error interno del servidor al obtener las ventas.' });
  }
};

export const getSale = async (req: Request, res: Response): Promise<void> => {
  /* #swagger.tags = ['Sales']
     #swagger.summary = 'Obtener una venta por ID con su respectivo cliente' */
  try {
    // const id = parseInt(req.params.id, 10);
    const id = parseInt(req.params.id as string, 10);
    if (isNaN(id)) {
      res.status(400).json({ message: 'El ID proporcionado debe ser un número válido.' });
      return;
    }

    const sale = await saleModel.getSaleById(id);
    if (!sale) {
      res.status(404).json({ message: 'Venta no encontrada.' });
      return;
    }
    res.json(sale);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error interno del servidor al obtener la venta.' });
  }
};

export const createSale = async (req: Request, res: Response): Promise<void> => {
  /* #swagger.tags = ['Sales']
     #swagger.summary = 'Crear una nueva venta con sus ítems de detalle (Transacción Atómica)'
     #swagger.parameters['body'] = {
        in: 'body',
        description: 'Datos de la venta y lista de productos',
        required: true,
        schema: {
          customer_id: 1,
          ticket: "B-0004",
          items: [
            { product_id: 1, quantity: 2, unit_price: 8.50 },
            { product_id: 2, quantity: 1, unit_price: 3.00 }
          ]
        }
     } */
  try {
    const { customer_id, ticket, items } = req.body;

    // Validación básica de campos requeridos
    if (!customer_id || !ticket || !Array.isArray(items) || items.length === 0) {
      res.status(400).json({ message: 'Datos de venta inválidos. Se requiere customer_id, ticket e items.' });
      return;
    }

    const newSaleWithDetails = await saleModel.insertSaleWithDetails({ customer_id, ticket, items });
    res.status(201).json(newSaleWithDetails);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al registrar la venta. Transacción abortada de forma segura.' });
  }
};
// fin - src/controllers/sale.controller.ts