import React, { Component } from "react";
import { StyleSheet, View, StatusBar, ScrollView } from "react-native";
import UserAddressComponent from "../../components/UserProfile/UserAddress/UserAddressComponent";
import AddFloatingButton from "../../components/UserProfile/UserAddress/AddFloatingButton";
import { useSelector, useDispatch } from 'react-redux'

function UserAddressList(props) {
  const data = useSelector(state => state.reduxStateData)
  const addressList = data.profileDetails.user_address_list || []


  return (
    <View style={styles.container}>
    
      <ScrollView>
       {
          addressList.map(function (address, index) {
            return <UserAddressComponent key={index} style={styles.userAddress} {...props} address={address}/>
          })
       }
        
      </ScrollView>
      <AddFloatingButton  {...props}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  userAddress: {
    alignSelf: "stretch",
  },

});



export default UserAddressList;

