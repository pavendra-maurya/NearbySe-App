import React, { Component, useState } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import Materialradio from "../../common/Materialradio";
import { useTheme } from '@react-navigation/native';
import { 
  titleStyle, 
  subTitleStyle, 
  imageStyle, 
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle
}  from '../../../components/common/color'


function DeliveryAddress(props) {
  const { colors } = useTheme();
  const address = props.address
  const radioState = props.radioState
  const toggle = props.toggle
  return (
    <View style={[cardContainerStyle(colors), props.style]}>
      <View style={cardBodyStyle(colors)}>
        <View style={cardBodyContentStyle(colors)}>
          <Text style={titleStyle(colors)}>{address.address}</Text>
          <Text style={titleStyle(colors)}>{address.area}</Text>
          <Text style={titleStyle(colors)}>{address.landmark}</Text>
          <Text style={titleStyle(colors)}>{address.city}</Text>
          <Text style={titleStyle(colors)}>{address.pincode}</Text>
          <Text style={titleStyle(colors)} >{address.phone}</Text>
        </View>
      </View>
      <View style={styles.actionBody}>
        <TouchableOpacity style={styles.actionButton1} onPress={()=>toggle(address.user_address_id)}>
          <Materialradio style={styles.materialradio} selected={radioState} ></Materialradio>
          <Text style={titleStyle(colors)}>Select  </Text>
        </TouchableOpacity>
      </View>
    </View>

  );
}

const styles = StyleSheet.create({
  actionBody: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 10,
    marginRight: 10
  },
  actionButton1: {
    padding: 8,
    height: 36,
    flexDirection: "row"
  },

  materialradio: {
    height: 24,
    width: 24,
    alignSelf: "center",
    backgroundColor: "rgba(230, 230, 230,1)",
    marginRight: 10
  }




});

export default DeliveryAddress;
