import React, { createContext, useState, useContext, useEffect, ReactNode, Children } from "react";
import { Alert } from "react-native";
import { api } from "../config/api";

export type Product = {
    id: number
    nombre: string
    precio: number
    categoria: string 
    fotoBase64?: string | null
    createdAt: string
    codigoBarras?:string
}

type ProductContextType = {
    products: Product[]
    fetchProducts: () => void
    addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => Promise<boolean>
    updateProduct: (id: number, product: Omit<Product, 'id' | 'createdAt'>) => Promise<boolean>
    deleteProduct: (id: number) => void
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvaider({ children }: { children: ReactNode }) {

    const [products, setProducts] = useState<Product[]>([])

    const fetchProducts = async () => {
        try {
            const response = await api.get('/productos')
            setProducts(response.data)
        } catch (error) {
            Alert.alert('Error', 'No se pudo conectar con el servidor')
        }
    };

    useEffect(() => {
        fetchProducts()
    }, []);

    const addProduct = async (newProducto: Omit<Product, 'id' | 'createdAt'>) => {
        try {
            const response = await api.post('/productos', newProducto)
            setProducts([...products, response.data])
            return true;
        } catch (error) {
            Alert.alert("Error", "No se pudo guardar el producto")
            return false;
        }
    };

    const updateProduct = async (id: number, updateProduct: Omit<Product, 'id' | 'createdAt'>) => {
        try {
            const response = await api.put(`/productos/${id}`, updateProduct)
            setProducts(products.map(p => p.id === id ? response.data : p))
            return true;
        } catch (error) {
            Alert.alert("Error", "No se pudo Actualizar")
            return false;
        }
    };

    const deleteProduct = async (id: number) => {
        try {
            await api.delete(`/productos/${id}`)
            setProducts(products.filter(p => p.id !== id))
        } catch (error) {
            Alert.alert("Error", "No se pudo eliminar")
        }
    };

    return (
        <ProductContext.Provider value={{ products, fetchProducts, addProduct, updateProduct, deleteProduct }}>
            {children}
        </ProductContext.Provider>
    )
}

export function useProducts(){
    const context = useContext(ProductContext)
    if (!context) throw new Error("Debe usarse dentro de un Producto Provider")
        return context;
}