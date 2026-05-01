import React from 'react'
import { NavBarComponents } from './Components/NavBarComponents'
import { Navigate, Routes, Route } from 'react-router-dom'
import { ProductsPage } from './pages/ProductsPage'
import { CartPage } from './pages/CartPage'
import { ProductProvider } from './context/ProductProvider'
import { CartProvider } from './context/CartProvider'

export const CarritoApp = () => {
    return (
        <ProductProvider>
            <CartProvider>
                <NavBarComponents />
                <div className='container'>
                    <Routes>
                        <Route path='/' element={<ProductsPage />} />
                        <Route path='/carrito' element={<CartPage />} />
                        <Route path='/*' element={<Navigate to='/' />}></Route>
                    </Routes>
                </div>
            </CartProvider>
        </ProductProvider>
    )
}
