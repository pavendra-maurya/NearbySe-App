import React, { Component } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import NumericInput from 'react-native-numeric-input'
import { useTheme } from '@react-navigation/native';
import {
  titleStyle,
  subTitleStyle,
  imageStyle,
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle
} from '../../common/color'

function SubscriptionItemCard(props) {
  const { colors } = useTheme();
  const itemData = props.itemData
  return (
    <View style={[cardContainerStyle(colors), props.style, { elevation: 0, borderWidth: 0 }]}>
      <View style={cardBodyStyle(colors)}>
        <View style={cardBodyContentStyle(colors)}>
          <Text style={titleStyle(colors)} >Name: {itemData.item_details.item_name}</Text>
          <Text style={subTitleStyle(colors)}>Quantity: {itemData.item_unit}</Text>
          <Text style={subTitleStyle(colors)}>Price: {itemData.item_price}</Text>
        </View>
        <Image
        loadingIndicatorSource={ require('../../../assets/images/progress.png')}
          source={
            {
              uri: itemData.item_details.item_image
            }
          }
          style={imageStyle(colors)}
        ></Image>
      </View>
      <View style={styles.actionBody}>
        <NumericInput
          value={props.itemCount}
          onChange={value => props.updateItemToCart(value)}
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

    </View>

  );
}

const styles = StyleSheet.create({
  actionBody: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 10,
    marginLeft: 10,
    marginRight: 40
  },
});

export default SubscriptionItemCard;
