import React, { Component, useEffect, useState } from "react";
import { StyleSheet, View, StatusBar, ScrollView, ToastAndroid } from "react-native";
import ShopItemCard from "../../components/ShopDetails/ShopItem/ShopItemCard";
import Spinner from "react-native-loading-spinner-overlay";
import { useSelector, useDispatch } from 'react-redux'
import { REQUEST_FETCH_ITEM } from "../../redux/actions/actions";


function ShopItemScreen(props) {
  const data = useSelector((state) => state.reduxStateData);
  const dispatch = useDispatch();
  const [isLoader, setLoader] = useState(true)
  const cartShop = data.cartDetails.filter(obj => obj.shop_id == props.route.params.shop_id)[0];
  const [isFirstLand, setIsFirstLand] = useState(true)
  const changeFirstLandStatus = () => {
    setIsFirstLand(false)
  }
  const shopDetails = () => {
    return {
      shop_id: data.itemDetails.shop_id,
      shop_image_url: data.itemDetails.shop_image_url,
      delivery_distance: data.itemDetails.delivery_distance,
      shop_description: data.itemDetails.shop_description,
      shop_name: data.itemDetails.shop_name,
      shop_location: data.itemDetails.shop_location,
    }
  }
  useEffect(() => {
    dispatch({
      type: REQUEST_FETCH_ITEM,
      id: props.route.params.shop_id,
    });
    const timer = setTimeout(() => setLoader(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (data.isRequestLoader || isLoader)
    return (<Spinner
      visible={data.isRequestLoader || isLoader}
      textContent={"Loading..."}
      textStyle={styles.spinnerTextStyle}
    />)
  else
    return (
      <View style={styles.container}>
        {data.isRequestSuccess && !isLoader ? (
          <ScrollView>
            {data.itemDetails.shop_item_list.map(function (item, index) {
              return (
                <ShopItemCard
                  key={index}
                  style={styles.shopItemCard}
                  {...props}
                  data={item}
                  shopId={props.route.params.shop_id}
                  shopDetails={shopDetails()}
                  addItemCount={getAddItemInCartCount(cartShop, item.shop_item_id)}
                  changeFirstLandStatus={changeFirstLandStatus}
                  isFirstLand={isFirstLand}
                />
              );
            })}
          </ScrollView>
        ) : null}
      </View>
    );
}

export default ShopItemScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  spinnerTextStyle: {
    color: '#FFF',
  },
  shopItemCard: {
    alignSelf: "stretch",
  },
});

const getAddItemInCartCount = (cartShop, shop_item_id) => {
  if (cartShop !== undefined) {
    const itemList = cartShop.cart_item_list
    if (itemList.length > 0) {
      const item = itemList.filter(obj => obj.shop_item_id == shop_item_id)[0]
      if (item == undefined)
        return 0
      return item.item_count
    }
    else { return 0 }
  }
  else {
    return 0;
  }
}