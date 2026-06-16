import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan'
import authRoutes from './modules/auth/auth.route';
import projectRoutes from './modules/project/project.route'
import swaggerUi from 'swagger-ui-express';
import swaggerJsdoc from 'swagger-jsdoc';

// const swaggerUi = require("swagger-ui-express");
// const swaggerJsdoc = require("swagger-jsdoc");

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

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "CONSTRUCTION_BACKEND",
      version: "1.0.0",
      description: "Express Swagger API Documentation",
    },
    servers: [
      {
        url: "http://localhost:5000",
      },
    ],
  components: {
  securitySchemes: {
    bearerAuth: {
      type: "http",
      scheme: "bearer",
      bearerFormat: "JWT",
    },
  },
},
  },

   apis: ["./src/modules/**/*.ts"], 
};

const swaggerSpec = swaggerJsdoc(options);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Construction Backend Running 🚀',
  });
});

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/project', projectRoutes );

export default app;