import { useContext } from "react";
import { CartContext } from "../CartContext.jsx";
import { getProductData } from "../Data/Itemes";
import { Button } from "antd";

function CartProduct({id,quantity}){
    const Cart=useContext(CartContext)
    const ProductData=getProductData(id)
return(
      <>
       <p>{ProductData.title}</p>
       <p>تعداد:{quantity}</p>
       <p>قیمت محصول:{quantity*ProductData.price}</p>
       <Button size='small' type='dashed' onClick={()=>Cart.deleteFromCart(id)} >حذف</Button>
     </>
)
}

export default CartProduct;