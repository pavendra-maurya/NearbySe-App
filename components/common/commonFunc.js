export const getRandonImageUrl = () =>{
    const listOfUrl =new Array(
        "http://35.233.193.220:4000/shop/shop1.png", 
        "http://35.233.193.220:4000/shop/shop10.png", 
        "http://35.233.193.220:4000/shop/shop2.png", 
        "http://35.233.193.220:4000/shop/shop3.png", 
        "http://35.233.193.220:4000/shop/shop4.png", 
        "http://35.233.193.220:4000/shop/shop5.png", 
        "http://35.233.193.220:4000/shop/shop6.png", 
        "http://35.233.193.220:4000/shop/shop7.png", 
        "http://35.233.193.220:4000/shop/shop8.png", 
        "http://35.233.193.220:4000/shop/shop9.png"
    )
   const index= Math.floor(Math.random() * 10);
   return listOfUrl[index]
}
