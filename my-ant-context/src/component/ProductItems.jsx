import React from 'react'
import {Card ,Button,Row} from 'antd'
import { CartContext } from '../CartContext.jsx';
import { useContext } from 'react';

function ProductItems({product}) {
   const cart=useContext(CartContext);
   const productQuantity = cart.getProductQuantity(product.id);


  return (
    <Card hoverable cover={<img alt={product.title} src={product.image} style={{width:'200px',height:'100%'}} />} 
    style={{height:'350px', objectFit:'cover'}}>
     <Card.Meta title={product.title}  description={`${product.price} تومان`}/>
    <div style={{textAlign:'right', marginTop:'10px'}}>
      {productQuantity>0 ? (
         <>
        <Row >
        <col span={12} style={{textAlign:'right'}}>
          <p>تعداد : {getProductOuntity}</p>
          </col>
          <col span={12}>
          <Button onClick={()=>cart.addItemstoCart(product.id)} style={{marginLeft:'5px'}} type='dashed'>+</Button>
          <Button onClick={()=>cart.removeFromCart(product.id)} style={{marginLeft:'5px'}} type='dashed'>-</Button>
        </col>
        </Row>
        <Button onClick={()=>cart.deleteFromCart(product.id)} type='primary' danger>
          حذف از سبد خرید
        </Button>
         </>
         ):(
        <Button onClick={()=>cart.deleteFromCart(product.id)}
         danger type='primary'>افزودن به سبد خرید</Button> 
    )}
      
    </div>
    </Card>
   
  )
}

export default ProductItems;
