import { Router } from "express";

import {
    getProductos,
    getProducto,
    createProduct,
    updateProduct,
    deleteProduct
}from "../controllers/controllers.js"

const router = Router();

//Obtener todos
router.get("/",getProductos)

//Obtener uno por id 
router.get("/:id",getProducto)

//Crear
router.post("/",createProduct)

//Actualizar
router.put("/:id",updateProduct)

//Eliminar
router.delete("/:id",deleteProduct)

export default router;