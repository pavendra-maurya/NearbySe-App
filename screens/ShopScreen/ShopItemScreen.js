import React, { Component, useEffect, useState, useLayoutEffect } from "react";
import {
  StyleSheet, View, TouchableOpacity,
  SafeAreaView,
  FlatList,
  TextInput,
  Dimensions,
  Text
} from "react-native";
import ShopItemCard from "../../components/ShopDetails/ShopItem/ShopItemCard";
import Spinner from "react-native-loading-spinner-overlay";
import { useSelector, useDispatch } from 'react-redux'
import { REQUEST_FETCH_ITEM } from "../../redux/actions/actions";
import Icon from "react-native-vector-icons/MaterialIcons";


function ShopItemScreen(props) {
  const [search, setSearch] = useState('')
  const [isSearchAllow, setIsSearchAllow] = useState(false)
  const { width, height } = Dimensions.get('window');

  const [inputBoxSize, setInputBoxSize] = useState(100)
  const data = useSelector((state) => state.reduxStateData);
  const [itemDetails, setItemDetails] = useState(data.itemDetails.shop_item_list || [])
  const [filteredItemDetails, setFilteredItemDetails] = useState(itemDetails)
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


  const SearchFilterFunction = (text) => {
    const newData = itemDetails.filter(function (item) {
      const itemData = item.item_details.item_name ? item.item_details.item_name.toUpperCase() : ''.toUpperCase();
      const textData = text.toUpperCase();
      return itemData.indexOf(textData) > -1;
    });
    setFilteredItemDetails(newData)
    console.log("fdfdfdddffd  " + text)
    setSearch(text)
  }

  React.useLayoutEffect(() => {
    props.navigation.setOptions({

      headerTitle: () => (
        <View style={{ alignItems: "center", fontSize: 20 }}>
          {
            isSearchAllow ?
              null
              : <Text style={{
                fontSize: 20,
                fontWeight: "bold", 
                color: "white"
              }}>Select Items</Text>
          }
        </View>
      ),

      headerLeft: () => (
        <View>
          {
            isSearchAllow ?
              <TouchableOpacity onPress={() => { SearchFilterFunction(''); setIsSearchAllow(false) }} style={{ marginLeft: 10 }}>
                <Icon
                  name="keyboard-backspace"
                  size={25}
                  color="white"
                />
              </TouchableOpacity>
              : <TouchableOpacity onPress={() => { props.navigation.goBack() }} style={{ marginLeft: 10 }}>
                <Icon
                  name="keyboard-backspace"
                  size={25}
                  color="white"
                />
              </TouchableOpacity>
          }
        </View>

      ),

      headerRight: () => (
        <View style={{ flexDirection: "row", marginRight: 10, alignContent: "center", alignItems: "center" }}>

          {
            isSearchAllow ?
              <View style={{ flexDirection: "row", alignContent: "center", alignItems: "center" }}>
                <TextInput
                  placeholder={"Search Items"}
                  clearButtonMode={"always"}
                  defaultValue={search}
                  onBlur={() => setInputBoxSize(100)}
                  onFocus={() => setInputBoxSize(200)}
                  onChangeText={text => SearchFilterFunction(text)}
                  style={{
                    height: 38,
                    width: width * 2.8 / 4,
                    color: "white",
                    fontSize: 16,
                    borderRadius: 10,
                  }}
                />
                <TouchableOpacity onPress={() => { setIsSearchAllow(false); SearchFilterFunction(''); }} >
                  <Icon
                    name="cancel"
                    size={25}
                    color="white"
                  />
                </TouchableOpacity>
              </View>
              :
              <TouchableOpacity onPress={() => setIsSearchAllow(true)}>
                <Icon
                  name="search"
                  size={25}
                  color="white"
                />
              </TouchableOpacity>
          }


        </View>
      ),
    });
  }, [isSearchAllow]);

  const renderView = (data) => {
    return (
      <ShopItemCard
        style={styles.shopItemCard}
        {...props}
        data={data.item}
        shopId={props.route.params.shop_id}
        shopDetails={shopDetails()}
        addItemCount={getAddItemInCartCount(cartShop, data.item.shop_item_id)}
        changeFirstLandStatus={changeFirstLandStatus}
        isFirstLand={isFirstLand}
      />
    );
  }

  if (data.isRequestLoader || isLoader || !data.isRequestSuccess)
    return (<Spinner
      visible={data.isRequestLoader || isLoader}
      textContent={"Loading..."}
      textStyle={styles.spinnerTextStyle}
    />)
  else
    return (
      <SafeAreaView style={styles.container}>
        <FlatList
          data={filteredItemDetails}
          renderItem={renderView}
          keyExtractor={item => item.shop_item_id}
          initialNumToRender={10}
        />
      </SafeAreaView >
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