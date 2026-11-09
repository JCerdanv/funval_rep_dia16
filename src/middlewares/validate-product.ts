// (dia 19-20) src/middlewares/validate-product.ts
import { Request, Response, NextFunction } from "express";
import { z, ZodError } from "zod";

// Definición del esquema con las reglas de negocio
export const productSchema = z.object({
  name: z
    .string("El nombre es requerido")
    .min(1, "El nombre no puede estar vacío")
    .max(100, "El nombre no puede superar los 100 caracteres"),
  description: z
    .string()
    .max(100, "La descripción no puede superar los 100 caracteres")
    .optional(),
  price: z
    .number("El precio es requerido")
    .positive("El precio debe ser un número mayor a 0"),
  cost: z
    .number()
    .positive("El costo debe ser un número positivo")
    .optional(),
  stock: z
    .number()
    .int("El stock debe ser un número entero")
    .nonnegative("El stock no puede ser negativo")
    .optional()
});

export type ProductDTO = z.infer<typeof productSchema>;

// Middleware Express
export const validateProduct = (req: Request, res: Response, next: NextFunction): void => {
  try {
    // Validar y parsear el body contra el esquema
    req.body = productSchema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      res.status(400).json({
        message: "Error de validación en los datos del producto",
        errors: error.issues.map((err) => ({
          campo: err.path.join("."),
          mensaje: err.message
        }))
      });
      return;
    }
    res.status(500).json({ message: "Error interno durante la validación" });
  }
};
// (dia 20) src/middlewares/validate-product.ts