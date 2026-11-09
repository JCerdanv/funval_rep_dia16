// (dia 20) src/routes/sale.routes.ts
import { Router } from 'express';
import * as saleController from '../controllers/sale.controller.js';

const router: ReturnType<typeof Router> = Router();

router.get('/', saleController.getSales);
router.get('/:id', saleController.getSale);
router.post('/', saleController.createSale);

export default router;
// fin - src/routes/sale.routes.ts