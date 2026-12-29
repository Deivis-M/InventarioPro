import express from "express";
import type { Request, Response } from "express";
import cors from "cors";

import routes from "./routes.ts";

const app = express();

// Permite recibir JSON
app.use(express.json({ limit: '10mb'}));

// Permite peticiones desde otros orígenes
app.use(cors());

// Rutas
app.use("/productos", routes);

const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Servidor corriendo en puerto 3000");
});