import React, { Component } from "react";
import { StyleSheet, TouchableOpacity, Text } from "react-native";

function RepeatItemButton(props) {
  return (
    <TouchableOpacity style={[styles.container, props.style]}
    onPress={()=>{props.checkoutItem()}}
    >
      <Text style={styles.schedule}>Subscribe</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
  },
  schedule: {
    color: "#fff",
    fontSize: 20
  }
});

export default RepeatItemButton;
