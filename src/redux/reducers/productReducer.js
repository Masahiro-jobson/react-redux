// first parameter is initial state / second one is action

import { ActionTypes } from "../constants/actionTypes";

// initialState is an object which has empty array (products)
const initialState = {
    products:[{
        id: 1,
        title: "Jacob",
        category: "programmer",
    }]
}
export const productReducer = (state = initialState, {type, payload}) => {
    switch (type){
        case ActionTypes.SET_PRODUCTS:
            return state; 
        default:
            return state; 
    }

}