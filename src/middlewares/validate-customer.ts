// (dia 19-20) src/middlewares/validate-customer.ts
import { Request, Response, NextFunction } from "express";
// import { z, ZodError } from "zod";
import { z } from "zod"; // Removida la importación directa de ZodError para evitar conflictos


// Definición del esquema para clientes

export const customerSchema = z.object({
  name: z
    .string("El nombre del cliente es requerido") 
    .min(1, "El nombre no puede estar vacío")
    .max(100, "El nombre no puede superar los 100 caracteres"),
  ecorreo: z
    .string("El correo electrónico es requerido")
    .email("El formato del correo electrónico no es válido")
    .max(150, "El correo electrónico no puede superar los 150 caracteres"),
  phone_number: z
    .string()
    .max(20, "El número de teléfono no puede superar los 20 caracteres")
    .optional()
});

export type CustomerDTO = z.infer<typeof customerSchema>;

// Middleware
export const validateCustomer = (req: Request, res: Response, next: NextFunction): void => {
  try {
    req.body = customerSchema.parse(req.body);
    next();
  } catch (error) {
    
    if (error instanceof z.ZodError) {
      res.status(400).json({
        message: "Error de validación en los datos del cliente",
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

// fin - src/middlewares/validate-customer.ts