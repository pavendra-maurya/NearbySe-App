import React, { Component } from "react";
import { StyleSheet, TouchableOpacity, Text } from "react-native";

function AddMapLocation(props) {
  return (
    <TouchableOpacity style={[styles.container, props.style]} 
    onPress={()=>{  props.navigation.navigate("UserLocation")  }}>
      <Text style={styles.selectOnMap}>Select On Map</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(139,195,72,1)",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    borderRadius: 2,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1
    },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    elevation: 2,
    minWidth: 88,
    paddingLeft: 16,
    paddingRight: 16
  },
  selectOnMap: {
    color: "#fff",
    fontSize: 18
  }
});

export default AddMapLocation;
