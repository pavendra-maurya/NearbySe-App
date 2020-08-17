import React, { Component } from 'react';

import { StyleSheet, View, Image, TouchableOpacity, Text } from 'react-native';

function AddFloatingButton(props) {
  return (
    <View>
      <TouchableOpacity style={styles.TouchableOpacityStyle}
        onPress={() =>  {
            props.navigation.navigate("AddNewAddressScreen",{
              data:{action:"create"}
          })}}
      >
        <View>
          <Image source={require("../../../assets/images/Floating.png")}
            style={styles.FloatingButtonStyle} />
        </View>
      </TouchableOpacity>
    </View>
  )

}

export default AddFloatingButton;

const styles = StyleSheet.create({
  TouchableOpacityStyle: {
    position: 'absolute',
    width: 60,
    alignItems: 'center',
    justifyContent: 'center',
    right: 10,
    bottom: 20,
  },

  FloatingButtonStyle: {
    resizeMode: 'contain',
    width: 60,
    height: 60,
  }
});