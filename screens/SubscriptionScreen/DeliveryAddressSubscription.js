import React, { Component, useState, useEffect } from "react";
import { StyleSheet, View, ToastAndroid, ScrollView } from "react-native";
import DeliveryAddress from "../../components/UserCart/DeliveryAddress/DeliveryAddress";
import DeliveryAddressFooter from "../../components/UserCart/DeliveryAddress/DeliveryAddressFooter";
import { useSelector, useDispatch } from 'react-redux'
import { REQUEST_ADD_SCHEDULE } from '../../redux/actions/actions'
import Spinner from 'react-native-loading-spinner-overlay';

function DeliveryAddressSubscription(props) {
  const data = useSelector(state => state.reduxStateData)
  const addressList = data.profileDetails.user_address_list || []
  const [selectedId, setSelectedId] = useState("");
  const [subscriptionData, setSubscriptionData] = useState("");
  const [isLoader, setLoader] = useState(false);
  const dispatch = useDispatch()

  useEffect(() => {
    setSubscriptionData(props.route.params.subscription_data)
  }, [])

  const showToast = (message) => {
    ToastAndroid.showWithGravity(
      message,
      ToastAndroid.LONG,
      ToastAndroid.CENTER
    );
  };

  const toggle = (id) => {
    setSelectedId(id)
  }

  const checkoutSubscription = () => {
    if (selectedId === "") {
      showToast("Please select address")
    }
    else {
      const address = getAddressById()
      subscriptionData.address_lat = address.latitude
      subscriptionData.address_lng = address.longitude
      subscriptionData.user_address = getAddressDeliveryAddress(address)
      subscriptionData.user_id = data.profileDetails.user_phone
      subscriptionData.user_phone = data.profileDetails.user_phone
      subscriptionData.user_name = data.profileDetails.user_name
      dispatch({
        type: REQUEST_ADD_SCHEDULE,
        payload: subscriptionData
      })
      setLoader(true)
    }

  }

  const getAddressById = () => {
    return addressList.filter(address => address.user_address_id === selectedId)[0]
  }

  const getAddressDeliveryAddress = (addressDetails) => {
    return addressDetails.address + " ," +
      addressDetails.area + " " +
      addressDetails.landmark + " " +
      addressDetails.city + ", " +
      addressDetails.pincode + ", " +
      addressDetails.phone + ", "
  }
  if (isLoader && data.isRequestPostLoader === false) {
    if (data.subscriptionResDetails.error_code === 0)
         props.navigation.navigate("Schedule")
    else {
      showToast(data.subscriptionResDetails.error_msg)
      setLoader(false)
    }
  }


  return (
    <View style={styles.container}>
      <Spinner
        visible={data.isRequestPostLoader}
        textContent={'Loading...'}
        textStyle={styles.spinnerTextStyle}
      />
      <ScrollView>
        {
          addressList.map(function (address, index) {
            return <DeliveryAddress
              key={index}
              style={styles.deliveryAddressCard}
              radioState={address.user_address_id === selectedId}
              toggle={toggle}
              {...props}
              address={address}
            />
          })
        }
      </ScrollView>
      <DeliveryAddressFooter  action={"schedule"}  {...props} checkout={checkoutSubscription} />
    </View>
  );
}

export default DeliveryAddressSubscription;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  deliveryAddressCard: {
    alignSelf: "stretch",
  },
  spinnerTextStyle: {
    color: '#FFF',
  },
});


