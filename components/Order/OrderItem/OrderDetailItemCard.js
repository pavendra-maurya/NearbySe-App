import React, { Component } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import {
  titleStyle,
  subTitleStyle,
  imageStyle,
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle
} from '../../../components/common/color'
import { useTheme } from '@react-navigation/native';


function OrderDetailItemCard(props) {
  const { colors } = useTheme();
  const orderItem = props.orderItem
  let opacity = 1
  if (!orderItem.is_item_available)
    opacity = 0.6


  return (
    <View style={[cardContainerStyle(colors), props.style, { opacity: opacity }]}>
      <View style={cardBodyStyle(colors)}>
        <View style={cardBodyContentStyle(colors)}>
          <Text style={titleStyle(colors)}
          >Name: {orderItem.item_name}</Text>
          {
            orderItem.modifed_price_status ?
              <View style={{ flexDirection: "row" }}>
                <Text style={[subTitleStyle(colors), { textDecorationLine: "line-through", color: "red" }]} >Cost: {orderItem.item_price}</Text>
                <Text style={[subTitleStyle(colors), { marginLeft: 10 }]} >Cost: {orderItem.modified_price}</Text>
              </View>
              :
              <Text style={subTitleStyle(colors)} >Cost: {orderItem.item_price}</Text>
          }

          {
            orderItem.modified_quantity_status ?
              <View style={{ flexDirection: "row" }}>
                <Text style={[subTitleStyle(colors), { textDecorationLine: "line-through", color: "red" }]} >Quantity: {orderItem.item_count}</Text>
                <Text style={[subTitleStyle(colors), { marginLeft: 10 }]} >Quantity: {orderItem.modified_quantity}</Text>
              </View>
              :
              <Text style={subTitleStyle(colors)} >Quantity: {orderItem.item_count}</Text>
          }
          <Text style={subTitleStyle(colors)} >Per Unit: {orderItem.item_quantity_unit}</Text>


          {
            !orderItem.is_item_available ?
              <Text style={[titleStyle(colors), { color: "red" }]} >Item is not available</Text>
              : null

          }
        </View>
        <Image
          loadingIndicatorSource={require('../../../assets/images/progress.png')}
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
