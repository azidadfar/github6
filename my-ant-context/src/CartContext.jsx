import { createContext, useState } from "react";
import{getProductData} from './Data/Itemes.js'


export const CartContext=createContext({
    Items:[],
    getProductQuantity:()=>{},
    addItemstoCart:()=>{},
    removeFromCart:()=>{},
    deleteFromCart:()=>{},
    goTotalAmount:()=>{}

})

export function CartProvider({children}){
    const[cartProducts,setCartProducts]=useState([])
    
    ///quantity(تابعی که نعدادمحصولات رو پیدا میکنه)

    function getProductQuantity(id){
      const quantity=cartProducts.find((item)=>item.id===id?.quantity)
      if(quantity===undefined){
        return 0
      }
      return quantity
    }

     ///add

    function addItemstoCart(id){
        const quantity=getProductQuantity(id)

        if(quantity ===0 ){
           setCartProducts([...cartProducts,{id:id,quantity:1}])
        }else{
           setCartProducts(
            cartProducts.map((item)=>
                item.id===id ? {...item,quantity:item.quantity+1}:item)
           )
        }
    }

    //delete

    function deleteFromCart(id){
       setCartProducts((cartProducts)=>cartProducts.filter((item)=>{
        return item.id !=id
       }))
    }

    ///remove

     function removeFromCart(id){
        const quantity= getProductQuantity(id)
        if(quantity===1){
           deleteFromCart(id)
        }else{
        setCartProducts(
            cartProducts.map((item)=>{
                item.id===id ? {...item,quantity:item.quantity-1}:item
            })
        )
        }
     }

     //amount

     function goTotalAmount(){
        let totalAmount=0;
        cartProducts.map((item)=>{
            const ProductData = getProductData(item.id)
            totalAmount += ProductData.price * item.quantity
        })
        return totalAmount;
     }

     ////provider props

    const ContextValue={
    Items:cartProducts,
    getProductQuantity,
    addItemstoCart,
    removeFromCart,
    deleteFromCart,
    goTotalAmount
}
return(
    <CartContext.Provider value={ContextValue}>
        {children}
    </CartContext.Provider>
)
}
