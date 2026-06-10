import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan'
import authRoutes from './modules/auth/auth.route';

const app = express();

app.use(cors());

app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

app.use(morgan('dev'));



app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Construction Backend Running 🚀',
  });
});

app.use('/api/v1/auth', authRoutes);

export default app;