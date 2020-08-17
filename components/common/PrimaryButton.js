import React, { Component } from "react";
import { StyleSheet, TouchableOpacity, Text, Alert  } from "react-native";
import { View } from "react-native-animatable";
import { useTheme } from '@react-navigation/native';


function PrimaryButton(props) {
  const { colors } = useTheme();
  let readOnly = false;
  if (props.readOnly) {
    readOnly = props.readOnly
  }
  return (
    <View>
      {
        readOnly ?
          <View style={[styles.notReadOnlyConatiner, { borderColor: colors.header }]}>
            <Text style={[styles.caption, { color: props.textColor || colors.header }]}>{props.name || "BUTTON"}</Text>
          </View>
          :
          <TouchableOpacity style={[styles.readOnlyConatiner, { borderColor: props.buttonColor || colors.header }]}
            onPress={
              () => {
                if (props.screenCall) {
                  props.navigation.navigate(props.screenCall, { data: props.data || 0 });
                }
                if (props.funCall) {

                  if (props.alert_title || props.alert_msg){
                    Alert.alert(
                      props.alert_title,
                      props.alert_msg,
                      [
                        {
                          text: "Cancel",
                          onPress: () => {},
                          style: "cancel"
                        },
                        {

                        },
                        { text: "OK", onPress: () => props.funCall(), style: "destructive" }
                      ],
                      { cancelable: false }
                    );
                  }
                  else{
                    props.funCall()
                  }
                }
              }
            }
          >
            <Text style={[styles.caption, { color: props.buttonColor || colors.header }]}>{props.name || "BUTTON"}</Text>
          </TouchableOpacity>
      }
    </View>
  );
}

const styles = StyleSheet.create({
  notReadOnlyConatiner: {
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    minWidth: 90,
    maxWidth: 300,
    height: 30,
    paddingLeft: 16,
    paddingRight: 16,
    backgroundColor: "#fff"
  },
  caption: {
    fontSize: 14
  },


  readOnlyConatiner: {
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    borderRadius: 2,
    shadowColor: "#000",
    borderRadius: 10,
    shadowOffset: {
      width: 0,
      height: 1
    },
    shadowOpacity: 0.35,
    shadowRadius: 5,
    elevation: 2,
    minWidth: 90,
    maxWidth: 300,
    height: 30,
    paddingLeft: 16,
    paddingRight: 16,
    backgroundColor: "#fff"
  }

});

export default PrimaryButton;
