import type { Request, Response } from "express";
import prisma from "../database/prisma";

//Obtener todos los Productos 
export const getProductos = async (
    req: Request,
    res: Response
) => {
    try {
        const productos = await prisma.producto.findMany();
        res.json(productos)
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener los productos",
        });
    }
};

//Obtner un producto por id 
export const getProducto = async (
    req: Request,
    res: Response
) => {
    try {
        const { id } = req.params;
        const producto = await prisma.producto.findUnique({
            where: {
                id: Number(id),
            },
        });

        if (!producto) {
            return res.status(404).json({ mensaje: "Producto no encontrado", });
        }

        res.json(producto)

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al buscar el producto"
        });
    }
};

//Crear Producto
export const createProduct = async (
    req: Request,
    res: Response
) => {
    try {
        const { nombre, precio, categoria,codigoBarras, fotoBase64 } = req.body;

        if (!nombre || precio===undefined){
            return res.status(400).json({ mensaje: "Ingrese un nombre o precio valido " });
        }
        const nuevoProducto = await prisma.producto.create({
            data: {
                nombre,
                precio:Number(precio), 
                categoria, 
                codigoBarras,
                fotoBase64
            },
        });
        res.status(201).json(nuevoProducto)
    } catch (error) {
        res.status(500).json({mensaje: "Error al crear un producto"});
    }
};

//Actuañizar producto
export const updateProduct = async (
    req: Request,
    res: Response
)=>{
    try {
        const {id} = req.params;
        const { nombre, precio, categoria,codigoBarras, fotoBase64 } = req.body;

        const productoActualizado = await prisma.producto.update({
            where:{
                id:Number(id),
            },
            
            data:{
                nombre,
                precio:precio !== undefined ? Number(precio): undefined ,
                categoria,
                codigoBarras,
                fotoBase64
            },
        });
        res.json(productoActualizado)
    } catch (error) {
        res.status(500).json ({mensaje:"Error al actualizar producto"});
    }
};

// Eliminar producot
export const deleteProduct = async (
    req: Request,
    res: Response
)=> {
    try {
        const {id} = req.params;

        await prisma.producto.delete({
            where:{
                id:Number(id),
            },
        });

        res.json({mensaje:"Producto eliminado correctamente"});

    } catch (error) {
        res.status(500).json({mensaje:"Error al eliminar producto"});
    }
};