import { Extra, Size } from "@/generated/prisma";
import { RootState } from "@/redux/store";
import {PayloadAction, createSlice} from "@reduxjs/toolkit"

export type cartItem = {
    id: string,
    name: string,
    image:string,
    basePrice: number,
    quantity?: number,
    size?:Size,
    extras?:Extra[],
} ;
interface UpdateCartItemPayload {
  id: string;      
  increment: number; 
}

export type cartState = {
    items: cartItem[]

}
const initialCartItems = localStorage.getItem("cartItems",)

const initialState:cartState = {
    items:initialCartItems ? JSON.parse(initialCartItems) : [],

};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addCartItem : (state,action:PayloadAction<cartItem>) =>{
            const existingItem = state.items.find((item)=>item.id === action.payload.id);
            if(existingItem){
                existingItem.quantity = (existingItem.quantity || 0) +1 ;
                existingItem.size = action.payload.size ;
                existingItem.extras =  action.payload.extras ;
            }else{
                state.items.push({...action.payload,quantity:1});
            }
        },
        removeCartItem : (state,action:PayloadAction<{id:string}>) =>{
            const item = state.items.find((item)=>item.id === action.payload.id);
          
            if(item && item.quantity){
                if(item?.quantity == 1){
                    state.items = state.items.filter((item) => item.id !== action.payload.id);

                }else{
                    item.quantity -= 1 ;
                }
            }

        },
        removeItemFromCart : (state,action:PayloadAction<{id:string}>) =>{
            state.items =  state.items.filter((item)=>item.id !== action.payload.id);


        },
        updateCartItemQuantity: (state, action: PayloadAction<UpdateCartItemPayload>) => {
          const { id, increment } = action.payload;
          const item = state.items.find((item) => item.id === id);
    
          if (item) {
            item.quantity! += increment;
    
            // Empêcher une quantité négative
            if (item.quantity! < 1) {
              item.quantity = 1;
            }
          }
        },
        clearCart : (state) =>{
            state.items = [];
        },


    },
})

export const {addCartItem,removeCartItem,removeItemFromCart,clearCart,updateCartItemQuantity} = cartSlice.actions
export default cartSlice.reducer;

export const selectCartItems = (state:RootState)  => state.cart.items 