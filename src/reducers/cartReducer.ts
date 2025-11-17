import { db } from "../data/db";
import type { CartItem, Guitar, GuitarID } from "../types";

export type CartActions =
    { type: 'add_to_cart', payload: { item: Guitar } } | 
    { type: 'remove_from_cart', payload: { id: GuitarID } } |
    { type: 'increase_quantity', payload: { id: GuitarID } } |
    { type: 'decrease_quantity', payload: { id: GuitarID } } | 
    { type: 'clear_cart' };

export type CartState = {
    data: Guitar[];
    cart : CartItem[];
}

const initialCart = () : CartItem[] => {
    const localStorageCart = localStorage.getItem('cart')
    return localStorageCart ? JSON.parse(localStorageCart) : []
}

export const initialState : CartState = {
    data: db,
    cart: initialCart()
};

const MIN_ITEMS = 1
const MAX_ITEMS = 5

export const cartReducer = (state: CartState = initialState, action: CartActions): CartState => {
    switch (action.type) {
        case 'add_to_cart': {
            const itemExists = state.cart.find(guitar => guitar.id === action.payload.item.id)
            let updatedCart: CartItem[] = []
            if(itemExists) {
                updatedCart = state.cart.map( item => {
                    if(item.id === action.payload.item.id && item.quantity < MAX_ITEMS) {
                        return {
                            ...item,
                            quantity: item.quantity + 1
                        }
                    }
                    return item
                })
            } else {
                const newItem : CartItem = {...action.payload.item, quantity : 1}
                updatedCart = [...state.cart, newItem]
            }
            return {
                ...state,
                cart: updatedCart
            };
        }
        case 'remove_from_cart': {
            return {
                ...state,
                cart: state.cart.filter( item => item.id !== action.payload.id )
            };
        }
        case 'increase_quantity': {
            const updatedCart = state.cart.map( item => {
                if(item.id === action.payload.id && item.quantity < MAX_ITEMS) {
                    return {
                        ...item,
                        quantity: item.quantity + 1
                    }
                }
                return item
            })
            return {
                ...state,
                cart: updatedCart
            };
        }
        case 'decrease_quantity': {
            const updatedCart = state.cart.map( item => {
                if(item.id === action.payload.id && item.quantity > MIN_ITEMS) {
                    return {
                        ...item,
                        quantity: item.quantity - 1
                    }
                }
                return item
            })
            return {
                ...state,
                cart: updatedCart
            };
        }
        case 'clear_cart': {
            return {
                ...state,
                cart: []
            };
        }
        default:
            return state;
    }
}