import{Routes,Route}from 'react-router-dom'
import { Layout } from 'antd'
const{Header,Content}=Layout;
import NavBar from './component/NavBar.jsx';
import Shop from './page/Shop.jsx';
import {CartProvider}  from './CartContext.jsx'

function App() {
  return (
    <CartProvider>
    <Layout>
        <Header style={{backgroundColor:'#ffff',margin:0}}>
           <NavBar/>
      </Header>
      <Content style={{margin:'0 50px',marginTop:64}}>
      <Routes>
        <Route index element={<Shop/>}/>
      </Routes> 
      </Content>
    </Layout>
    </CartProvider>
  );
}

export default App
