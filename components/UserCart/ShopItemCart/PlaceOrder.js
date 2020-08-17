import React, { Component } from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import MaterialCommunityIconsIcon from "react-native-vector-icons/MaterialCommunityIcons";
import { useTheme } from '@react-navigation/native';

function PlaceOrder(props) {
  const { colors } = useTheme();


  return (
    <View style={[styles.container, props.style]}>
      <View style={styles.group3}>
        <View style={styles.rect3}>

          <TouchableOpacity
            onPress={() => { props.navigation.navigate("Home") }}
          >
            <MaterialCommunityIconsIcon
              name="home-outline"
              style={styles.icon2}
            ></MaterialCommunityIconsIcon>


            <Text style={[styles.home, { color: colors.header }]}>Home</Text>
          </TouchableOpacity>

        </View>
        <View style={styles.rect}>

          <TouchableOpacity style={styles.actionButton1}
            onPress={() => props.navigation.navigate("DeliveryAddressScreen",{
              shop_id:props.shop_id
            })}>
            <MaterialCommunityIconsIcon
              name="reminder"
              style={styles.icon}
            ></MaterialCommunityIconsIcon>
            <Text style={[styles.recurring, { color: colors.header }]}>Place Order</Text>
          </TouchableOpacity>

        </View>
        <View style={styles.rect2}>
          <Text style={[styles.totalItems, { color: "#737373" }]}>Items: {props.totalItem}</Text>
          <Text style={[styles.totalCost, { color: "#737373" }]}> Cost: {props.totalCost}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF",
    flexDirection: "row",
    elevation: 10,
    borderTopWidth: .1,
    borderTopColor: "#9A9A9A",
    shadowOffset: {
      height: -2,
      width: 0
    },
    shadowColor: "#111",
    shadowOpacity: 0.2,
    shadowRadius: 1.2
  },
  group3: {
    height: 60,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,1)",
    flex: 1
  },
  rect3: {
    alignSelf: "stretch",
    flex: 1,
    justifyContent: "center"
  },
  icon2: {
    color: "#737373",

    fontSize: 24,
    alignSelf: "center"
  },
  home: {
    fontFamily: "roboto-regular",
    color: "rgba(154,154,154,1)",
    alignSelf: "center",
    textAlign: "center"
  },
  rect: {
    flex: 1,
    height: 60,
    flexDirection: "column-reverse",
    alignItems: "center",
    alignSelf: "center",
    justifyContent: "center"
  },
  text: {
    fontFamily: "roboto-regular",
    color: "rgba(154,154,154,1)",
    alignSelf: "stretch",
    textAlign: "center"
  },
  icon: {
    color: "#8BC348",
    fontSize: 24,
    alignSelf: "center"
  },
  rect2: {
    flex: 1,
    height: 60,
    alignSelf: "center",
    justifyContent: "center"
  },
  totalItems: {
    fontFamily: "roboto-regular",
    textAlign: "center",
    alignSelf: "stretch"
  },
  totalCost: {
    fontFamily: "roboto-regular",
    textAlign: "center",
    alignSelf: "stretch"
  }
});

export default PlaceOrder;
