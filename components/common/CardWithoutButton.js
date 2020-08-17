import React, { Component } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";

function UserCartShopCard(props) {
  return (
    <View style={[styles.container, props.style]}>
      <View style={styles.cardBody}>
        <View style={styles.bodyContent}>
          <Text style={styles.titleStyle}>Shop Name</Text>
          <Text style={styles.subtitleStyle}>Description</Text>
          <Text style={styles.subtitleStyle}>Company</Text>
        </View>
        <Image
          source={require("../../assets/images/cardImage10.png")}
          style={styles.cardItemImagePlace}
        ></Image>
      </View>

    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 2,
    borderColor: "#CCC",
    flexWrap: "nowrap",
    backgroundColor: "#FFF",
    shadowColor: "#000",
    shadowOffset: {
      width: -2,
      height: 2

    },
    shadowOpacity: 0.1,
    shadowRadius: 1.5,
    elevation: 3,
    overflow: "hidden"
  },
  cardBody: {
    flexDirection: "row-reverse",
    justifyContent: "space-between"
  },
  bodyContent: {
    padding: 16,
    paddingTop: 15,
    flex: 1
  },
  titleStyle: {
    fontSize: 14,
    color: "#000",
    paddingBottom: 5
  },
  subtitleStyle: {
    fontSize: 12,
    color: "#000",
    lineHeight: 16,
    opacity: 0.5
  },
  cardItemImagePlace: {
    backgroundColor: "#ccc",
    height: 80,
    width: 80,
    margin: 10
  },


});

export default UserCartShopCard;
