import { useState } from "react";
import { useEffect } from "react";
import Swal from "sweetalert2";
import { ProductContext } from './ProductContext'

export const ProductProvider = ({ children }) => {

    const [products, setProducts] = useState([])

    const fetchProducts = async () => {
        try {
            const res = await fetch('https://fakestoreapi.com/products')
            const data = await res.json()
            setProducts(data)
        }
        catch (error) {
            Swal.fire(
                {
                    icon: 'error',
                    title: 'Error!',
                    text: 'Hubo un error al cargar los productos'
                }
            )
            console.error(error)
        }
    }

    useEffect(() => {
        fetchProducts()
    }, [])

    return (
        <ProductContext.Provider value={{ products }}>
            {children}
        </ProductContext.Provider>
    )
}
