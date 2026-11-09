// (dia 17) src/routes/product.routes.ts
import { Router } from 'express';
import { validateProduct } from '../middlewares/validate-product.js';
import * as productController from '../controllers/product.controller.js';

const router: ReturnType<typeof Router> = Router();

router.get('/', productController.getMenu);
router.get('/:id', productController.getProduct);
router.post('/', validateProduct, productController.createProduct);
router.put('/:id', validateProduct, productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

export default router;
// fin - src/routes/product.routes.ts