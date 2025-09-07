import {useState,useContext} from 'react'
import { Button,Badge,Modal } from 'antd'
import{ShoppingCartOutlined}from '@ant-design/icons'
import { getProductData } from '../Data/Itemes'
import CartProduct from './CartProduct.jsx'
import { CartContext } from '../CartContext.jsx'

function NavBar({id,quantity}) {
  const [showModal,setShowModal]=useState(false)
  const Cart=useContext(CartContext)
  const ProductCount=Cart.Items.reduce((sum,product)=>sum + Cart.getProductQuantity(product.id),0)

  const HandelShow=()=>{
    setShowModal(true)
  }

  const closeModal=()=>{
    setShowModal(false)
  }

  return (
    <div>
        <div className='navbar'>
    <Button type='dashed' onClick={HandelShow}>
        <Badge count={ProductCount}>
         <ShoppingCartOutlined/> سبد خرید
        </Badge>
    </Button>
    <Modal title='سبد خرید' onCancel={closeModal}
    open={showModal} styles={{body: { direction: 'rtl' } }}
    footer={null}
    >
      {ProductCount >0 ? (
       <>
     {Cart.Items.map((item)=>(
     <CartProduct key={item.id} id={item.id} quantity={item.quantity}/>
     ) )}
     <h3>مجموع قیمت : {Cart.goTotalAmount()}</h3>
     <Button onClick={closeModal} type='dashed'>
         بستن
     </Button>
       </>
      ):(
<h3>سبد خرید خالی است .</h3>
      )}
    </Modal>
        </div>

    </div>
  )
}

export default NavBar;
