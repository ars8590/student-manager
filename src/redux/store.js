import { configureStore} from "@reduxjs/toolkit";
import studentReducer from "./studentSlice"

const store = configureStore({
    reducer: {
        studentState: studentReducer
    }
})
export default store