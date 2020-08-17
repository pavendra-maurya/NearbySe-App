import React, { Component, useState } from "react";
import { StyleSheet, View} from "react-native";
import NumericInput from 'react-native-numeric-input'
import { useTheme } from '@react-navigation/native';



const NumericInputButton = (props) => {
    const { colors } = useTheme();
        
    funCall = props.funCall
    constitemCount= props.itemCount
    return (
      <View  >
        <View style={[styles.container,{borderColor:colors.header}]}>
        <NumericInput 
            value={constitemCount} 
            onChange={value => funCall(value)} 
            onLimitReached={(isMax,msg) => console.log(isMax,msg)}
            totalWidth={100} 
            totalHeight={30} 
            iconSize={24}
            step={1}
            valueType='integer'
            rounded 
            textColor={colors.text}
            iconStyle={colors.header} 
            minValue={0}
            maxValue={15}
            borderColor={colors.header}
            editable={false}
            />
        </View>
      </View>
    )
  
}

export default NumericInputButton

const styles = StyleSheet.create({
  container: {
    width:100,
    alignItems: "center",
    alignSelf: "stretch",
    borderWidth: 0,
    borderRadius: 6,
    flexWrap: "nowrap",
    backgroundColor: "#fff",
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
});