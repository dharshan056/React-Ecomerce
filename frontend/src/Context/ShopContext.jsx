import React, { createContext, useState } from "react";
import all_product from "../Components/Assets/all_product";

export const ShopContext = createContext(null);

const getDefaultCart = ()=>{
        return {};
    }

const ShopContextProvider = (props)=>{
   
     const [cartItems,setCartItems] = useState(getDefaultCart());
    
   
    
    const addToCart = (itemId, size)=>{
         const cartKey = `${itemId}-${size}`;
         setCartItems((prev)=>{
             const currentQty = prev[cartKey] || 0;
             return {...prev, [cartKey]: currentQty + 1};
         });
     }

     const removeFromCart = (itemId, size)=>{
         const cartKey = `${itemId}-${size}`;
         setCartItems((prev)=>{
             const currentQty = prev[cartKey] || 0;
             if (currentQty <= 1) {
                 const nextCart = {...prev};
                 delete nextCart[cartKey];
                 return nextCart;
             }
             return {...prev, [cartKey]: currentQty - 1};
         });
     }

     const getTotalCartAmount = () => {
         let totalAmount = 0;
         for (const key in cartItems) {
             const quantity = cartItems[key];
             if (quantity > 0) {
                 const [itemId] = key.split('-');
                 const itemInfo = all_product.find((product) => product.id === Number(itemId));
                 if (itemInfo) {
                     totalAmount += itemInfo.new_price * quantity;
                 }
             }
         }
         return totalAmount;
     };

     const getTotalCartItems = () => {
         let totalItem = 0;
         for (const key in cartItems) {
             const quantity = cartItems[key];
             if (quantity > 0) {
                 totalItem += quantity;
             }
         }
         return totalItem;
     }

     const contextValue ={getTotalCartItems,getTotalCartAmount,all_product,cartItems,addToCart,removeFromCart};

    return(
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;