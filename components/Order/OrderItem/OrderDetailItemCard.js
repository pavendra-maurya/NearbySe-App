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

  return (
    <View style={[cardContainerStyle(colors)  , props.style]}>
      <View style={cardBodyStyle(colors)}>
        <View style={cardBodyContentStyle(colors)}>
          <Text style={ titleStyle(colors)}
          >Name: {orderItem.item_name}</Text>
          <Text style={subTitleStyle(colors)} >Quantity: {orderItem.item_quantity_unit}</Text>
          <Text style={subTitleStyle(colors)} >Count: {orderItem.item_count}</Text>
         <Text style={subTitleStyle(colors)} >Cost: {orderItem.item_price}</Text>
        </View>
        <Image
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
