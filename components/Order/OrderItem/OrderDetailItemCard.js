import React, { Component } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import { 
  titleStyle, 
  subTitleStyle, 
  imageStyle, 
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle
}  from '../../../components/common/color'
import { useTheme } from '@react-navigation/native';


function OrderDetailItemCard(props) {
  const { colors } = useTheme();
  const orderItem = props.orderItem
  let opacity=1
  if(!orderItem.is_item_available)
        opacity=0.6


  return (
    <View style={[cardContainerStyle(colors)  , props.style,{opacity:opacity}]}>
      <View style={cardBodyStyle(colors)}>
        <View style={cardBodyContentStyle(colors)}>
          <Text style={ titleStyle(colors)}
          >Name: {orderItem.item_name}</Text>
          <Text style={subTitleStyle(colors)} >Quantity: {orderItem.item_quantity_unit}</Text>
          <Text style={subTitleStyle(colors)} >Count: {orderItem.item_count}</Text>
         <Text style={subTitleStyle(colors)} >Cost: {orderItem.item_price}</Text>
         { 
            !orderItem.is_item_available?
            <Text style={[titleStyle(colors),{color:"red"}]} >Item is not available</Text>
            :null

         }
        </View>
        <Image
        loadingIndicatorSource={ require('../../../assets/images/progress.png')}
          source={{
            uri: orderItem.item_image,
          }}
          style={imageStyle(colors)}
        ></Image>
      </View>

    </View>

  );
}



export default OrderDetailItemCard;
