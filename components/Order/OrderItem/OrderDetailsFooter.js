import React, { Component } from "react";
import { StyleSheet, View, TouchableOpacity, Text, Alert } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import OrderIcon from "react-native-vector-icons/Entypo";
import { useTheme } from "@react-navigation/native";

function OrderDetailsFooter(props) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, props.style]}>
      <View style={styles.orderDetailsFooterContainer}>
        {
          props.currentStatus !== "CANCELED" && props.currentStatus !=="DELIVERED" ?
            <TouchableOpacity style={styles.orderCancelButton}
              onPress={() => {
                Alert.alert(
                  "",
                  "Are you sure? you want to cancel order",
                  [
                    {
                      text: "Cancel",
                      onPress: () => {},
                      style: "cancel"
                    },
                    {

                    },
                    { 
                      text: "OK", 
                      onPress: () => props.updateOrderStatus() 
                    }
                  ],
                  { cancelable: false }
                );
              }}

            >
              <Icon
                name="cancel"
                style={[styles.cancelIcon, { color: "red" }]}
              ></Icon>
              <Text style={[styles.cancel, { color: "red" }]}>
                Cancel Order
          </Text>
            </TouchableOpacity>
            : null
        }
        {props.currentStatus === "CANCELED" ? <View style={styles.orderCurrentStatusText}>
          <Icon
            name="cancel"
            style={[styles.cancelIcon, { color: "red" }]}
          />
          <Text style={[styles.pending, { color: "red" }]}>
            {props.currentStatus}
          </Text>
        </View>

          :
          <View style={styles.orderCurrentStatusText}>
            <OrderIcon
              name="hour-glass"
              style={[styles.cancelIcon, { color: colors.header }]}
            />
            <Text style={[styles.pending, { color: colors.header }]}>
              {props.currentStatus}
            </Text>
          </View>
        }
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF",
    shadowColor: "#111",
    borderTopWidth: 0.1,
    borderTopColor: "#737373",
    borderRadius: 2,
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.2,
    elevation: 10,
    flexDirection: "row",
  },
  orderDetailsFooterContainer: {
    backgroundColor: "#E6E6E6",
    flexDirection: "row",
    flex: 1,
  },
  orderCancelButton: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,1)",
    justifyContent: "center",
    alignItems: "center",
    shadowOpacity: 0.2,
    elevation: 5,
  },
  cancelIcon: {
    color: "rgba(128,128,128,1)",
    fontSize: 24,
    marginTop: 0,
    marginBottom: 0,
  },
  cancel: {
    fontFamily: "roboto-regular",
    color: "#121212",
    marginTop: 0,
    marginBottom: 0,
  },
  orderCurrentStatusText: {
    backgroundColor: "rgba(255,255,255,1)",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
    flex: 1,
  },
  pending: {
    fontFamily: "roboto-regular",
  },
});

export default OrderDetailsFooter;
