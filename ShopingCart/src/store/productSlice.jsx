import { createSlice } from "@reduxjs/toolkit";

const status={idle:'idel',loading:'loading',error:'error'}
const productSlice = createSlice({
  name: "product",
  initialState: {
    data:[],
    status:status.idle

  },
  reducers: {
    addProduct(state, action) {

state.data=action.payload;   },
    setSatus(state,action){
        state.status=action.payload
    }
  },
});

export const { addProduct, setSatus } = productSlice.actions; // ✅ Corrected line
export default productSlice.reducer;
export const fetchProduct=()=>{
    return async function fetchProductThunk(dispatch,getState){
dispatch(setSatus(status.loading))
try{
    const res=await fetch('https://fakestoreapi.com/products');
    const data=await res.json();
    dispatch(addProduct(data));
    dispatch(setSatus(status.idle))
}    
catch(err){
    dispatch(setSatus(status.error))        

}}}
