import express from 'express';
import cors from 'cors';
import { router as productRoutes } from './routes/product.routes.js';
import authRoutes from './routes/auth.routes.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use('/api/auth', authRoutes);
app.use('/api/products', authentication, productRoutes);

export default app;
