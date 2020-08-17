import React from "react";
import { StyleSheet, View, Text, ScrollView } from "react-native";
import CheckoutFooter from './CheckoutFooter'


function CheckOutStatus(props) {

  return (
    <View style={styles.container}>
      <ScrollView >
        <View style={styles.rect}>
          <Text style={styles.loremIpsum}>neighbourhood</Text>
          <Text style={styles.loremIpsum}>Thank you for supporting your</Text>
          <Text style={styles.orderNumber112345}>Order Number: {props.route.params.order_id}</Text>
          <Text style={styles.successMessage}>Success</Text>
        </View>
      </ScrollView>
      <CheckoutFooter {...props}/>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,1)"
  },

  rect: {
    height: 200,
    backgroundColor: "rgba(255,255,255,1)",
    borderWidth: 5,
    borderColor: "rgba(126,211,33,1)",
    borderStyle: "dotted",
    borderRadius: 30,
    flexDirection: "column-reverse",
    alignItems: "center",
    justifyContent: "flex-end",
    shadowColor: "rgba(74,74,74,1)",
    shadowOffset: {
      width: 2,
      height: 2
    },
    
    shadowRadius: 10,
    marginTop: 150,
    marginLeft: 30,
    marginRight: 30
  },
  successMessage: {
    fontFamily: "roboto-regular",
    color: "#121212",
    marginTop: 10,
    marginBottom: 10
  },
  orderNumber112345: {
    fontFamily: "roboto-regular",
    color: "#121212",
    marginTop: 10,
    marginBottom: 10
  },
  loremIpsum: {
    fontFamily: "roboto-regular",
    color: "rgba(183,66,66,1)",
    textAlign: "center",
    alignSelf: "stretch",
    marginTop: 10,
    marginBottom: 10
  }
});

export default CheckOutStatus;
