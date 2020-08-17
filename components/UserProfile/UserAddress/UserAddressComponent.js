import React, { Component } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import PrimaryButton from "../../common/PrimaryButton";
import { useTheme } from '@react-navigation/native';
import { titleStyle, subTitleStyle, imageStyle } from '../../../components/common/color'
import { REQUEST_DELETE_ADDRESS } from '../../../redux/actions/actions'
import { useDispatch } from "react-redux";


function UserAddressComponent(props) {
  const dispatch = useDispatch();
  const address = props.address
  const { colors } = useTheme();
  const deleteAddress = (address_id) => {
    dispatch({
      type: REQUEST_DELETE_ADDRESS,
      id: address_id
    });
  }

  return (
    <View style={[styles.container, props.style]}>
      <View style={styles.cardBody}>
        <View style={styles.bodyContent}>
          <Text style={titleStyle(colors)}>{address.address}</Text>
          <Text style={titleStyle(colors)}>{address.area}</Text>
          <Text style={titleStyle(colors)}>{address.landmark}</Text>
          <Text style={titleStyle(colors)}>{address.city}</Text>
          <Text style={titleStyle(colors)}>{address.pincode}</Text>
          <Text style={titleStyle(colors)} >{address.phone}</Text>
        </View>
      </View>
      <View style={styles.actionBody}>
        <PrimaryButton screenCall={"AddNewAddressScreen"} data={{ action: "edit", address: address }} name={"Edit Address"} {...props} />
        <PrimaryButton
          funCall={()=>deleteAddress(address.user_address_id)}
          name={"Remove"}
          alert_msg="Are you sure? you want to remove !!"
        />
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

  subtitleStyle: {
    fontSize: 12,
    color: "#000",
    lineHeight: 16,
    padding: 2
  },
  cardItemImagePlace: {
    backgroundColor: "#ccc",
    height: 80,
    width: 80,
    margin: 16
  },
  actionBody: {
    padding: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    marginRight: 10
  },
  actionButton1: {
    padding: 8,
    height: 36,
    flexDirection: "row"
  },
  actionText1: {
    fontSize: 14,
    color: "#000",
    opacity: 0.9
  },
  materialradio: {
    height: 24,
    width: 24,
    alignSelf: "center",
    backgroundColor: "rgba(230, 230, 230,1)",
    marginRight: 10
  }


});

export default UserAddressComponent;