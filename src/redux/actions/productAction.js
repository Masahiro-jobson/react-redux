
import { ActionTypes } from "../constants/actionTypes"
// 3 actions are here (SET, SELECTED, and REMOVE_SELECTED)

export const setProducts = (products) => {
    return {
        // Action always return object which is the type as key and payload
        type: ActionTypes.SET_PRODUCTS,
        payload: products,

    }
}

export const selectedProduct  = (product) => {
    return {
        // Action always return object which is the type as key and payload
        type: ActionTypes.SELECTED_PRODUCT,
        payload: product,

    }
}