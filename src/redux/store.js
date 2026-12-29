import { configureStore } from "@reduxjs/toolkit";
import studentReducer from "./studentSlice";
import authReducer from "./authSlice";

const store = configureStore({
    reducer: {
        studentState: studentReducer,
        authState: authReducer,
    },
});

export default store;