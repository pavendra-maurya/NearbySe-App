import React, { Component } from "react";
import { StyleSheet, View, TouchableOpacity, Text } from "react-native";
import MaterialCommunityIconsIcon from "react-native-vector-icons/MaterialCommunityIcons";
import { useTheme } from '@react-navigation/native';

const DeliveryAddressFooter = (props) =>{
  const { colors } = useTheme();
  
  let cancelScreen="Cart"
  if (props.action === "schedule")
        cancelScreen="ShopItemScreen"
  

  return (
    <View style={[styles.container, props.style]}>
      <View style={styles.rect}>
        <TouchableOpacity style={styles.buttonWrapper2}
        onPress={()=>{props.navigation.navigate("AddNewAddressScreen",{data:{action: props.action ||"checkout"}})}}
        >
          <MaterialCommunityIconsIcon
            name="crosshairs-gps"
            style={styles.icon2}

          ></MaterialCommunityIconsIcon>
          <Text style={[styles.newAddress,{color:colors.header}]}>New Address</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonWrapper1}
         onPress={()=>props.navigation.navigate(cancelScreen)}
        >
          <MaterialCommunityIconsIcon
            name="cancel"
            style={styles.icon1}
          ></MaterialCommunityIconsIcon>
          <Text style={[styles.btn1Text,{color:colors.header}]}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.activeButtonWrapper}
         onPress={props.checkout}>
          <MaterialCommunityIconsIcon
            name="check-outline"
            style={styles.activeIcon}
          ></MaterialCommunityIconsIcon>
          <Text style={[styles.checkOut,{color:colors.header}]}>CheckOut</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF",
    flexDirection: "row",
    shadowColor: "#111",
    shadowOffset: {
      width: 0,
      height: -2
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.2,
    elevation: 10,
    borderTopWidth:.1,
    borderTopColor:"#737373"
  },
  rect: {
    backgroundColor: "rgba(255,255,255,1)",
    flexDirection: "row",
    justifyContent: "space-between",
    flex: 1
  },
  buttonWrapper2: {
    flex: 1,
    paddingTop: 8,
    paddingBottom: 10,
    paddingHorizontal: 12,
    minWidth: 80,
    maxWidth: 168,
    alignItems: "center",
    alignSelf: "center",
    justifyContent: "space-between"
  },
  icon2: {
    backgroundColor: "transparent",
    color:"#737373",
    fontSize: 24,
    opacity: 0.8,
    alignSelf: "center"
  },
  newAddress: {
    fontSize: 12,
   
    backgroundColor: "transparent",
    paddingTop: 4,
    alignSelf: "center",
    textAlign: "center"
  },
  buttonWrapper1: {
    flex: 1,
    paddingTop: 8,
    paddingBottom: 10,
    paddingHorizontal: 12,
    minWidth: 80,
    maxWidth: 168,
    alignItems: "center",
    alignSelf: "center",
    justifyContent: "space-between"
  },
  icon1: {
    backgroundColor: "transparent",
    color: "red",
    fontSize: 24,
    opacity: 0.8,
    alignSelf: "center"
  },
  btn1Text: {
    fontSize: 12,
   
    backgroundColor: "transparent",
    paddingTop: 4,
    alignSelf: "center",
    textAlign: "center"
  },
  activeButtonWrapper: {
    flex: 1,
    paddingTop: 6,
    paddingBottom: 10,
    paddingHorizontal: 12,
    minWidth: 80,
    maxWidth: 168,
    alignItems: "center",
    alignSelf: "stretch"
  },
  activeIcon: {
    backgroundColor: "transparent",
    color: "green",
    fontSize: 24,
    opacity: 0.8
  },
  checkOut: {
    fontSize: 14,
    
    backgroundColor: "transparent",
    paddingTop: 4,
    alignSelf: "stretch",
    textAlign: "center"
  }
});



export default DeliveryAddressFooter;
