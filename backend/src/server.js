import helmet from 'helmet';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { rateLimit } from 'express-rate-limit';
import router from './routes/auth.routes.js';

dotenv.config();

console.log(`Hello ${process.env.HELLO}`);

const app = express();
app.use(helmet());
const port = process.env.PORT || 3000;

const corsOptions = {
    origin: process.env.CORS_ORIGIN,
    optionsSuccessStatus: 200
};

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    ipv6Subnet: 56
})

app.use(morgan('dev'));

app.use(limiter);

app.use(cors(corsOptions));

app.use(express.json({ limit: '10kb' }));

app.use('/api/auth', router);

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.listen(port, () => {
    console.log(`Servidor rodando em modo ${process.env.NODE_ENV} na porta ${port}`);
})