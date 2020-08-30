import React from "react";
import { View, Text, Image } from "react-native";
import { useTheme } from '@react-navigation/native';
import {
  titleStyle,
  subTitleStyle,
  imageStyle,
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle
} from '../../components/common/color'
//import {getRandonImageUrl}  from '../common/commonFunc'

function ShopDetailsCard(props) {
  const { colors } = useTheme();
  const randomUrl = ""
  let imageUrl = { uri: randomUrl }
  
  if (props.data.shop_image_url !== "" && props.data.shop_image_url !== " " && props.data.shop_image_url !== null) {
    imageUrl = { uri: props.data.shop_image_url }
  }

  return (
    <View style={[cardContainerStyle(colors), props.style]}>
      <View style={cardBodyStyle(colors)}>
        <View style={cardBodyContentStyle(colors)}>
          <Text style={[titleStyle(colors), { fontSize: 18 }]} >
            Shop Name: {props.data.shop_name}
          </Text>
          <Text style={titleStyle(colors)}>
            Shop Desc: {props.data.shop_description}
          </Text>
          <Text style={titleStyle(colors)}>
            Dist- {Math.round(props.data.distance_from_shop * 1000) / 1000} km
          </Text>
        </View>
        <Image
          loadingIndicatorSource={ require('../../assets/images/progress.png')}
          source={imageUrl}
          style={imageStyle(colors)}
        />
      </View>
    </View>
  );
}


export default ShopDetailsCard;
