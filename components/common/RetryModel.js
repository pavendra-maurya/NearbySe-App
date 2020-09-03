import React, { Component } from "react";
import { StyleSheet, View, Modal, Text , Image} from "react-native";
import { useTheme } from "@react-navigation/native";
import PrimaryButton from "../../components/common/PrimaryButton";
import {
  cardBodyStyle,
} from "../../components/common/color";
const RetryModel=(props) =>{
  const { colors } = useTheme();
  return (
    <View style={styles.centeredView}>
      <Modal
        animationType="slide"
        transparent={true}
        visible={props.retryModelVisible}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.textInputContainer}>
              <Image style={{width:50,height:50}} source={require("../../assets/images/retry.png")} />
            </View>
            <View style={[cardBodyStyle(colors), { margin: 20}]}>
              <PrimaryButton name="Retry" funCall={() => props.retryFunCall()} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  )
}



export default RetryModel;

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
  },
  modalView: {
    height:150,
    margin: 10,
    backgroundColor: "white",
    borderRadius: 10,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    flexDirection: "column",
  },

});

