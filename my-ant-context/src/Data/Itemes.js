const ProductList=[{
    id:1,
    title:'ایرپاد ',
    price:199,
    image:'./images/image copy 2.png'
},
{
    id:2,
    title:'آیپد',
    price:499,
    image:'./images/image copy 3.png'
},
{
    id:3,
    title:'هدفون',
    price:425,
    image:'./images/image copy.png'
},
{
    id:4,
    title:'مک بوک',
    price:1999,
    image:'./images/image.png'
},
{
    id:5,
    title:'آیفون',
    price:899,
    image:'./images/image copy 4.png'
},
{
    id:6,
    title:'ماوس',
    price:299,
    image:'./images/image copy 5.png'
},
{
    id:7,
    title:'اپل واچ',
    price:499,
    image:'./images/image copy 6.png'
},
{
    id:8,
    title:'میکرفون',
    price:699,
    image:'./images/image copy 7.png'

},
]

const getProductData=(id)=>{
let ProductData=ProductList.find((product)=>product.id===id)
return ProductData
}
 

export {ProductList,getProductData}