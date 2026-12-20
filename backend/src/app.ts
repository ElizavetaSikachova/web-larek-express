import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'path';
import { errors } from 'celebrate';
import productRouter from './routes/product.routes';
import orderRouter from './routes/order.routes';
import errorHandler from './middlewares/error-handler';
import notFound from './middlewares/not-found';
import { requestLogger, errorLogger } from './middlewares/logger';

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URL = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017/weblarek';

app.use(cors());
app.use(express.json());

// Раздача картинок из backend/public
app.use(express.static(path.join(__dirname, '..', 'public')));

// Логгер запросов — до всех роутов
app.use(requestLogger);

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    method: req.method,
    path: req.path,
    message: 'API server is running',
  });
});

app.use('/product', productRouter);
app.use('/order', orderRouter);

// 404 для несуществующих маршрутов
app.use(notFound);

// Логгер ошибок — после роутов, но до обработчика ошибок
app.use(errorLogger);

// Ошибки celebrate (валидация до контроллера)
app.use(errors());

// Централизованная обработка ошибок
app.use(errorHandler);

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });