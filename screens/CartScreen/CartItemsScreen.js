import React, { Component } from "react";
import { StyleSheet, View, StatusBar, ScrollView } from "react-native";
import CartItem from "../../components/UserCart/ShopItemCart/CartItem";
import PlaceOrder from "../../components/UserCart/ShopItemCart/PlaceOrder";
import { useSelector } from 'react-redux'

const getShopItemList = (data, cart_shop_id) =>{
  return data.filter(obj => obj.cart_shop_id===cart_shop_id)[0]
}

function CartItemsScreen(props) {
  const data = useSelector(state => state.reduxStateData).cartDetails;
  const details  = getShopItemList(data,props.route.params.cart_shop_id) || []
 
  const cart_item_list = details.cart_item_list || []
  let totalItemCount=0
  if (cart_item_list.length==0)
  
    props.navigation.navigate("Cart")
  return (
    <View style={styles.container}>
          <ScrollView>
            {
              cart_item_list.map(function (itemData, index) {
                totalItemCount= totalItemCount+itemData.item_count
                return <CartItem  key={index} style={styles.cartItem} itemData={itemData}  shop_id={details.shop_id}/>
              })

            } 
          </ScrollView>
          <PlaceOrder 
          {...props} 
          totalCost={details.total_cart_amount} 
          totalItem={totalItemCount}
          shop_id={details.shop_id}
          /> 
    </View>
  );
}

export default CartItemsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  cartItem: {
    alignSelf: "stretch"
  }
});

