import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import swaggerUi from "swagger-ui-express";
import httpLogger from "./utils/httpLogger";
import authRoutes from "./authentication/auth.routes";
import userRoutes from "./user-management/user.route";
import openapiSpec from "./docs/openapi";
import type { Request, Response } from "express";

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use(httpLogger);

app.get("/api-docs.json", (_req: Request, res: Response) => {
  res.json(openapiSpec);
});
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(openapiSpec, {
    explorer: true,
    swaggerOptions: {
      persistAuthorization: false,
      tryItOutEnabled: true,
    },
  }),
);

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

export default app;