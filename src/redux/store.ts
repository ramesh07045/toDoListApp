import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./slice/themeSlice";



export const Store = configureStore({
    reducer: {
        theme: themeReducer
    }
}) 