import { Router } from 'express';
import { createOrder } from '../controllers/order.controller';
import { validateOrderBody } from '../middlewares/validation';

const orderRouter = Router();

orderRouter.post('/', validateOrderBody, createOrder);

export default orderRouter;