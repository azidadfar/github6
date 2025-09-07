import React from 'react'
import { Col, Row } from 'antd'
import ProductItems from '../component/ProductItems.jsx'
import {ProductList} from '../Data/Itemes.js'
function Shop() {
  return (
        <Row gutter={[16,16]}>
        {ProductList.map(item=>(
           <Col key={item} xs={24} sm={12} md={8} lg={6} style={{display:'flex' ,justifyContent:"center"}}>
            <ProductItems product={item} />
           </Col>)
        )}
        </Row> 
  )
}

export default Shop;
