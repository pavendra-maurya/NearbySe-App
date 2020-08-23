import React, { useState } from "react";
import { StyleSheet, View, Text, Image, ActivityIndicator, ToastAndroid } from "react-native";
import PrimaryButton from "../../common/PrimaryButton";
import NumericButton from "../../common/NumericButton";
import { useTheme } from "@react-navigation/native";
import { useSelector, useDispatch } from "react-redux";
import { REQUEST_ADD_CART } from "../../../redux/actions/actions";
import Spinner from "react-native-loading-spinner-overlay";
import NumericInput from 'react-native-numeric-input'

import {
  titleStyle,
  subTitleStyle,
  imageStyle,
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle,
} from "../../../components/common/color";

function ShopItemCard(props) {
  const { colors } = useTheme();
  const dispatch = useDispatch();
  const data = useSelector((state) => state.reduxStateData);
  const [isLoader, setLoader] = useState(false)
  const itemData = props.data;
  const shop_id = props.shopId;
  const shopDetails = props.shopDetails;
  const addItemCount = props.addItemCount;
  const [trackCount, setTrackCount] = useState(0)

  const showToast = (msg) => {
    ToastAndroid.showWithGravity(
      msg,
      ToastAndroid.SHORT,
      ToastAndroid.BOTTOM
    );
  };

  if (addItemCount !== trackCount) {

    if (props.isFirstLand) {
      showToast("Your cart already has items")
      props.changeFirstLandStatus()
    }
    else {
      showToast("Cart successfully updated")
    }

    setTrackCount(addItemCount)
  }



  const addItemToCart = () => {
    // setLoader(true)
    dispatch({
      type: REQUEST_ADD_CART,
      payload: {
        item_count: 1,
        shop_id: shop_id,
        shop_item_id: itemData.shop_item_id,
      },
    });
  };


  const updateItemToCart = (count) => {
    dispatch({
      type: REQUEST_ADD_CART,
      payload: {
        item_count: count,
        shop_id: shop_id,
        shop_item_id: itemData.shop_item_id,
      },
    });
  };

  return (
    <View style={[cardContainerStyle(colors), props.style]}>
      <View style={cardBodyStyle(colors)}>
        <View style={cardBodyContentStyle(colors)}>
          <Text style={titleStyle(colors)}>
            Name: {itemData.item_details.item_name}
          </Text>
          <Text style={subTitleStyle(colors)}>
            Desc: {itemData.item_details.item_description}
          </Text>
          <Text style={subTitleStyle(colors)}>
            Company: {itemData.item_selling_company}
          </Text>
          <Text style={subTitleStyle(colors)}>
            Quantity: {itemData.item_sell_perunit + " " + itemData.item_unit}
          </Text>
          <Text style={subTitleStyle(colors)}>
            Cost: {itemData.item_price} Rs
          </Text>
        </View>
        <Image
          loadingIndicatorSource={ require('../../../assets/images/progress.png')}
          source={{
            uri: itemData.item_details.item_image,
          }}
          style={imageStyle(colors)}
        />
         
      </View>
      <View style={styles.actionBody}>
        <View>
          {itemData.is_item_repeatable ? (
            <PrimaryButton
              name={"Subscribe"}
              screenCall={"CreateSubscription"}
              {...props}
              data={{ itemData: itemData, shopDetails: shopDetails }}
            />

          ) : null}
        </View>
        <View>
          {

            addItemCount == 0 ? (
              <PrimaryButton
                key={itemData.shop_item_id}
                name={"Add"}
                funCall={() => {
                  addItemToCart();
                }}
                {...props}
              />
            ) : (
                <View style={[styles.container, { borderColor: colors.header }]}>
                  <NumericInput
                    value={addItemCount}
                    onChange={value => updateItemToCart(value)}
                    onLimitReached={(isMax, msg) => console.log(isMax, msg)}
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
              )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  actionBody: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    marginLeft: 10,
    marginRight: 10,
  },
  buttonContainer: {
    width: 100,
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
  }
});

export default ShopItemCard;
