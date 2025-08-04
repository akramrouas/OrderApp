import { cartItem } from "@/redux/features/cart/cartSlice";

export const getCartQuantity = (cart:cartItem[]) =>{

  return  cart.reduce((quantity,item) => item.quantity! + quantity , 0  )

}