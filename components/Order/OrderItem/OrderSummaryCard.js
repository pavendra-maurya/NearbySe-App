import React, { Component } from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { useTheme } from '@react-navigation/native';
import {
  titleStyle,
  subTitleStyle,
  imageStyle,
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle
} from '../../../components/common/color'


function OrderSummaryCard(props) {
  const { colors } = useTheme();

  return (
    <View style={[cardContainerStyle(colors), props.style]}>
      <View style={cardBodyStyle(colors)}>
        <View style={cardBodyContentStyle(colors)}>
          <Text style={titleStyle(colors)} >Order Number : {props.orderId}</Text>
          <Text style={titleStyle(colors)}>Date : {props.checkoutDateTime}</Text>
        </View>
        <View style={cardBodyContentStyle(colors)}>
          <Text style={titleStyle(colors)}>Total Items : {props.totalItemCount}</Text>
          <Text style={titleStyle(colors)}>Total Cost : {props.totalCost}</Text>
        </View>
      </View>
    </View>

  );
}

export default OrderSummaryCard;
