import React, { Component } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import PrimaryButton from '../../../components/common/PrimaryButton'
import { useTheme } from '@react-navigation/native';
import { useSelector, useDispatch } from "react-redux";
import { REQUEST_ADD_CART } from "../../../redux/actions/actions";
import NumericInput from 'react-native-numeric-input'

import {
  titleStyle,
  subTitleStyle,
  imageStyle,
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle
} from '../../common/color'


function CardWithTwoButtons(props) {
  const dispatch = useDispatch();
  const { colors } = useTheme();
  const itemData = props.itemData;
  const shop_id = props.shop_id

  const deleteItemToCart = () => {
    dispatch({
      type: REQUEST_ADD_CART,
      payload: {
        item_count: 0,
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
          <Text style={titleStyle(colors)} >{itemData.item_name.trim()}</Text>
          <Text style={subTitleStyle(colors)}>Per Unit: {itemData.item_quantity_unit.trim()}</Text>
          <Text style={subTitleStyle(colors)}>Cost : {itemData.item_price}</Text>
        </View>
        <Image
          loadingIndicatorSource={ require('../../../assets/images/progress.png')}
          source={
            // require("../../../assets/images/cardImage10.png")
            {
              uri: itemData.item_image
            }
          }
          style={imageStyle(colors)}
        ></Image>
      </View>
      <View style={styles.actionBody}>
        <PrimaryButton name={"Delete"}  funCall={deleteItemToCart} {...props} />
        <NumericInput
          value={itemData.item_count}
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
        {/* </View> */}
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
    marginRight: 10
  },

});

export default CardWithTwoButtons;
