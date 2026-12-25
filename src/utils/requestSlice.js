import { createSlice } from "@reduxjs/toolkit";
const requestSlice = createSlice({
    name:"request",
    initialState:null,
    reducers:{
        addRequest:((state,action) => {
            return action.payload
        }),
        removeRequest:(state,action)=> {
            const filteredArray = state.filter((r) => r._id !== action.payload);
            return filteredArray;
        }

    }

})
export const {addRequest,removeRequest} = requestSlice.actions
export default requestSlice.reducer