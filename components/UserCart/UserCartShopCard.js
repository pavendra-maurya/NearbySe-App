import React, { Component } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import {
  titleStyle,
  subTitleStyle,
  imageStyle,
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle
} from '../../components/common/color'
import { useTheme } from '@react-navigation/native';


function UserCartShopCard(props) {
  const { colors } = useTheme();
  const shopData = props.data;
  let imageUrl = require("../../assets/images/imageLogo.jpg")
  if (shopData.shop_image !== "" && shopData.shop_image !== " " && shopData.shop_image !== null) {
    imageUrl = { uri: shopData.shop_image }
  }

  const totalItemCount = shopData.cart_item_list.map(obj => obj.item_count).reduce(function(a, b){return a + b}, 0)

  return (
    <View style={[cardContainerStyle(colors), props.style]}>
      <View style={cardBodyStyle(colors)}>
        <View style={cardBodyContentStyle(colors)}>
          <Text style={titleStyle(colors)} >Shop Name: {shopData.shop_name}</Text>
          <Text style={subTitleStyle(colors)}>Total Price: {shopData.total_cart_amount}</Text>
          <Text style={subTitleStyle(colors)}>Items: {totalItemCount}  </Text>
        </View>
        <Image
          source={imageUrl}
          style={imageStyle(colors)}
        />
      </View>

    </View>

  );
}



export default UserCartShopCard;
