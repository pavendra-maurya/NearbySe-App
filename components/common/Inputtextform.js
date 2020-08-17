import React, { Component } from "react";
import { StyleSheet, View, TextInput, Text } from "react-native";
import { color } from "react-native-reanimated";

function Inputtextform(props) {
  const readOnly= props.readOnly
  return (
    <View style={[styles.container]}>
      { readOnly ?
         
         <TextInput
          value={props.data}
          editable={false}
          multiline={true}
         
          style={{color:"#000000"}}
         />
         :

         <TextInput
          placeholder={props.caption || "Placeholder"}
          keyboardType={props.keyboardType}
          multiline={true}
         />

      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderBottomWidth: 1,
    borderColor: "#D9D5DC",

    backgroundColor: "#fff",
    flexDirection: "row"
  },
});

export default Inputtextform;
