import React, { Component, useState, useEffect } from "react";
import { StyleSheet, View, ToastAndroid, ScrollView } from "react-native";
import DeliveryAddress from "../../components/UserCart/DeliveryAddress/DeliveryAddress";
import DeliveryAddressFooter from "../../components/UserCart/DeliveryAddress/DeliveryAddressFooter";
import { useSelector, useDispatch } from 'react-redux'
import { REQUEST_ORDER_CHECKOUT } from '../../redux/actions/actions'
import Spinner from 'react-native-loading-spinner-overlay';

function DeliveryAddressScreen(props) {
  const data = useSelector(state => state.reduxStateData)
  const addressList = data.profileDetails.user_address_list || []
  const [selectedId, setSelectedId] = useState("");
  const [isLoader, setLoader] = useState(false);
  const [shopId, setShopId] = useState("")
  const shopDetails = data.shopDetails.filter(obj => obj.shop_id === shopId)
  const dispatch = useDispatch()

  useEffect(() => {
    setShopId(props.route.params.shop_id)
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

  const checkout = () => {
    if (shopDetails.length < 1) {
      showToast("Shop does not deliver at this place")
    }
    else if (selectedId === "") {
      showToast("Please select address")
    }
    else {
      const cartDataDetails = data.cartDetails.filter(obj => obj.shop_id === shopId)[0]
      const payloadData = generateOrderDetails(addExatraDataInCart(cartDataDetails), shopDetails[0], data.profileDetails, getAddressById())
      dispatch({
        type: REQUEST_ORDER_CHECKOUT,
        payload: payloadData
      })
      setLoader(true)
    }

  }

  const getAddressById = () => {
    return addressList.filter(address => address.user_address_id === selectedId)[0]
  }

  if (isLoader && data.isRequestPostLoader === false) {
    if (data.checkoutDetails.error_code === 0)
      props.navigation.navigate("CheckoutScreen",{order_id:data.checkoutDetails.order_id})
    else {
      showToast(data.checkoutDetails.error_msg)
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
      <DeliveryAddressFooter   {...props} checkout={checkout} />
    </View>
  );
}


export default DeliveryAddressScreen;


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

const addExatraDataInCart = (data) =>{
  const cart_item_list = data.cart_item_list
  const changedCart_item_list = cart_item_list.map(obj=>{
    obj["modified_price"]=obj.item_price;
    obj["modified_quantity"]=obj.item_count;
    obj["modified_quantity_status"]=false;
    obj["modifed_price_status"]=false;
    return obj
  })
  data["cart_item_list"]=changedCart_item_list
  return data
}

const generateOrderDetails = (shopCartDetails, shopDetails, userDetails, addressDetails) => {
  return {
    cart_item_list: shopCartDetails.cart_item_list,
    shop_id: shopCartDetails.shop_id,
    shop_image: shopCartDetails.shop_image,
    shop_name: shopCartDetails.shop_name,
    subscription_id: 0,
    total_cart_amount: shopCartDetails.total_cart_amount,
    shop_lat: shopDetails.shop_location.latitude,
    shop_lng: shopDetails.shop_location.longitude,
    shop_delivery_dist: shopDetails.delivery_distance,
    user_cart_id: shopCartDetails.cart_shop_id,
    user_address: getAddressDeliveryAddress(addressDetails),
    address_lat: addressDetails.latitude,
    address_lng: addressDetails.longitude,
    user_phone: userDetails.user_phone,
    user_name:userDetails.user_name,
    order_modification_status:false

  }
}

const getAddressDeliveryAddress = (addressDetails) => {
  return addressDetails.address + " ," +
    addressDetails.area + " " +
    addressDetails.landmark + " " +
    addressDetails.city + ", " +
    addressDetails.pincode + ", " +
    addressDetails.phone + ", "
}