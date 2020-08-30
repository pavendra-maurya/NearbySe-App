import React, { Component } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import PrimaryButton from '../common/PrimaryButton'
import { useTheme } from '@react-navigation/native';
import {
  titleStyle,
  subTitleStyle,
  imageStyle,
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle
} from '../../components/common/color'



function OrderDetails(props) {
  const { colors } = useTheme();
  const months = ["JAN", "FEB", "MAR","APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const orderData = props.orderData
  const date = new Date(orderData.cart_checkout_date);
  const checkoutDateTime = date.getDate()+ "-" + months[date.getMonth()] + "-" + date.getFullYear() 
  const totalItemCount = orderData.cart_item_list.map(obj => obj.item_count).reduce(function(a, b){return a + b}, 0)

  const textColor = ()=>{
    if(orderData.last_order_status ==="CANCELED")
      return "red"
  }

  let imageUrl = require("../../assets/images/imageLogo.jpg")
  
  if (orderData.shop_image !== "" && orderData.shop_image !== " " && orderData.shop_image !== null) {
    imageUrl = { uri: orderData.shop_image }
  }
  
  return (
    <View style={[cardContainerStyle(colors), props.style]}>
      <View style={cardBodyStyle(colors)}>
        <View style={cardBodyContentStyle(colors)}>
          <Text style={subTitleStyle(colors)} >Ordered Id : {orderData.order_id}</Text>
          <Text style={subTitleStyle(colors)} >Ordered Date : {checkoutDateTime}</Text>
          <Text style={subTitleStyle(colors)} >Shop Name: {orderData.shop_name}</Text>
          <Text style={subTitleStyle(colors)} >Total Cost: {orderData.total_cart_amount}</Text>
          <Text style={subTitleStyle(colors)} >Total Items: {orderData.cart_item_list.length}</Text>
        </View>
        <Image
        loadingIndicatorSource={ require('../../assets/images/progress.png')}
          source={imageUrl}
          style={imageStyle(colors)}
        />
      </View>

      <View style={styles.actionBody}>
        <PrimaryButton
          name={orderData.last_order_status}
          readOnly={true}
          textColor={textColor()}
        />
        <PrimaryButton
          name={"View Order"}
          screenCall={"OrderItemScreen"}
          {...props}
          data={{order_id:orderData.order_id}}
        />
      </View>
    </View>

  );
}

const styles = StyleSheet.create({
  actionBody: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    marginLeft: 10,
    marginRight: 10
  },

});

export default OrderDetails;
