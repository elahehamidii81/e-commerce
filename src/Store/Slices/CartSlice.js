import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    items: [],
    totalPrice: 0,
    totalPriceAfterDiscount: 0,
}
const cartSlice = createSlice({
    initialState,
    name: 'cartSlice',
    reducers: {
        addItem: (state, action) => { 
            let add=false;
            state.totalPrice+=action.payload.price;
            state.totalPriceAfterDiscount+=action.payload.totalPriceAfterDiscount;
            state.items=state.items.map((item)=>{
                if(item._id==action.payload._id){
                    item.cartQuantity++;
                    add=true;
                }
                return item;
            })
            if(!add){
                state.items.push({...action.payload,cartQuantity:1});
            }
        },
        removeItem: (state, action) => {
            state.items=state.items.filter((item)=>{
                if(item._id==action.payload){
                    item.cartQuantity--;
                    state.totalPrice-=item.price;
                    state.totalPriceAfterDiscount-=item.totalPriceAfterDiscount;
                    if(item.cartQuantity==0){
                        return false;
                    }
                }
                return item;
            });
         },
        clearCart: (state) => {
            state.items = []
            state.totalPrice = 0
            state.totalPriceAfterDiscount = 0
        },
    },
});
export const { addItem, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer