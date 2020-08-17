import React, { Component } from "react";
import { StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { View } from "react-native-animatable";

function Materialradio(props) {
  return (
    <View  style={[styles.container, props.style]}>
      <Icon
        name={props.selected === true ? "radiobox-marked" : "radiobox-blank"}
        style={styles.radioIcon}
      ></Icon>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    backgroundColor: "transparent"
  },
  radioIcon: {
    color: "#3F51B5",
    fontFamily: "Roboto",
    fontSize: 23,
    lineHeight: 24
  }
});

export default Materialradio;
