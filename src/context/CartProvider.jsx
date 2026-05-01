import { CartContext } from './CartContext';
import { useReducer } from 'react';

export const CartProvider = ({ children }) => {

    const initialState = [];

    const shoppingReducer = (state = initialState, action = {}) => {
        switch (action.type) {
            case '[CART] Add Product':
                return [...state, action.payload]
            case '[CART] Remove Product':
                return state.filter(product => product.id !== action.payload)
            case '[CART] Plus One Product':
                return state.map(product => {
                    const cant = product.quantity + 1
                    if (product.id === action.payload) return {...product, quantity: cant}
                    return product
                })
            case '[CART] Minus One Product':
                return state.map(product => {
                    const cant = product.quantity - 1
                    if (product.id === action.payload && product.quantity > 1) return {...product, quantity: cant}
                    return product
                })
            default:
                return state;
        }
    }

    const [shoppingList, dispatch] = useReducer(shoppingReducer, initialState);

    const addProduct = (product) => {
        // Agregar la propiedad "quantity" al producto que se envía al carrito de compra
        product.quantity = 1;
        const action = {
            type: '[CART] Add Product',
            payload: product
        }
        dispatch(action);
    }
    const removeProduct = (id) => {
        const action = {
            type: '[CART] Remove Product',
            payload: id
        }
        dispatch(action);
    }
    const plusOneProduct = (id) => {
        const action = {
            type: '[CART] Plus One Product',
            payload: id
        }
        dispatch(action);
    }
    const minusOneProduct = (id) => {
        const action = {
            type: '[CART] Minus One Product',
            payload: id
        }
        dispatch(action);
    }

    return (
        <CartContext.Provider value={{ shoppingList, addProduct, removeProduct, plusOneProduct, minusOneProduct }}>
            {children}
        </CartContext.Provider>
    )
}