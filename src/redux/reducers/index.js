// combine multiple users in the index.js

import { combineReducers } from "redux";
import { productReducer } from "./productReducer";

export const reducers = combineReducers ({
    allProducts: productReducer,
})