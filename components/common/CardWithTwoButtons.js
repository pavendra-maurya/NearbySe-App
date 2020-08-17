import React, { Component } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import PrimaryButton from '../PrimaryButton'

function CardWithTwoButtons(props) {
  return (
    <View style={[styles.container, props.style]}>
      <View style={styles.cardBody}>
        <View style={styles.bodyContent}>
          <Text style={styles.titleStyle}>Item Name</Text>
          <Text style={styles.subtitleStyle}>Quantity : 4 Kgs</Text>
          <Text style={styles.subtitleStyle}>Cost: 100 Rs</Text>
        </View>
        <Image
          source={require("../../../assets/images/cardImage10.png")}
          style={styles.cardItemImagePlace}
        ></Image>
      </View>
      <View style={styles.actionBody}>
         <PrimaryButton name={"Schedule"} screenCall={"CreateSubscription"} {...props} />
         <PrimaryButton name={"Add"} funCall={al}  {...props} />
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
    padding: 10,
    paddingTop: 10,
    flex: 1
  },
  titleStyle: {
    fontSize: 14,
    color: "#000",
    paddingBottom: 10
  },
  subtitleStyle: {
    fontSize: 14,
    color: "#000",
    lineHeight: 16,
    opacity: 0.5
  },
  cardItemImagePlace: {
    height: 80,
    width: 80,
    margin: 10
  },
  actionBody: {
    flexDirection: "row",
    justifyContent: "space-between",
     marginBottom: 10,
     marginLeft: 10,
     marginRight: 10
  },
  
});

export default CardWithTwoButtons;
