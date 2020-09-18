import React, { Component, useEffect, useState } from "react";
import { StyleSheet, View, StatusBar, ScrollView, Text } from "react-native";
import OrderDetailItemCard from "../../components/Order/OrderItem/OrderDetailItemCard";
import OrderSummaryCard from '../../components/Order/OrderItem/OrderSummaryCard'
import OrderDetailsFooter from "../../components/Order/OrderItem/OrderDetailsFooter";
import { useSelector, useDispatch } from 'react-redux'
import { REQUEST_UPDATE_ORDER } from '../../redux/actions/actions'

function OrderItemScreen(props) {
  const data = useSelector(state => state.reduxStateData)
  const dispatch = useDispatch();

  const [orderId, setOrderId] = useState("")
  const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const orderData = data.orderDetails.filter(obj => obj.order_id === orderId) || []
  let totalItemCount = 0
  let checkoutDateTime = ""
  let totalCost = 0
  let currentStatus = ""
  let cart_item_list = []

  if (orderData.length > 0) {
    totalCost = orderData[0].total_cart_amount
    currentStatus = orderData[0].last_order_status
    cart_item_list = orderData[0].cart_item_list
    const date = new Date(orderData[0].cart_checkout_date);
    checkoutDateTime = date.getDate() + "-" + months[date.getMonth()] + "-" + date.getFullYear()
    totalItemCount = orderData[0].cart_item_list.filter(obj=>obj.is_item_available).map(obj => obj.modified_quantity).reduce(function (a, b) { return a + b }, 0)

  }
  useEffect(() => {
    setOrderId(props.route.params.data.order_id)
  }, [])

  const updateOrderStatus = () => {
    dispatch({ type: REQUEST_UPDATE_ORDER, id: orderId, status: "CANCELED", payload: {} });
  }
  return (
    <View style={styles.container}>
      <OrderSummaryCard
        orderId={orderId}
        totalItemCount={totalItemCount}
        checkoutDateTime={checkoutDateTime}
        totalCost={totalCost}
      />
      <ScrollView >
        {
          cart_item_list.map(function (orderItem, index) {
            return <OrderDetailItemCard
              key={index}
              style={styles.orderDetailItemCard}
              orderItem={orderItem}
            />
          })
        }
      </ScrollView>
      <OrderDetailsFooter
        currentStatus={currentStatus}
        style={styles.orderDetailFooter}
        {...props}
        updateOrderStatus={updateOrderStatus}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },

  orderDetailItemCard: {
    alignSelf: "stretch",
  },

  orderDetailFooter: {
    height: 60,
    position: "relative",
    left: 0,
    right: 0,
    bottom: 0
  },

});


export default OrderItemScreen;
