import React, { useEffect } from "react";
import { View, ScrollView, Text, Image } from "react-native";
import { REQUEST_SUBSCRIPTION_ORDER } from '../../redux/actions/actions'
import { useSelector, useDispatch } from 'react-redux'
import Spinner from 'react-native-loading-spinner-overlay';
import {
  titleStyle,
  subTitleStyle,
  imageStyle,
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle,
} from '../../components/common/color'
import { useTheme } from '@react-navigation/native';

function SubscriptionOrder(props) {
  const { colors } = useTheme();
  const data = useSelector(state => state.reduxStateData)
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: REQUEST_SUBSCRIPTION_ORDER })
  }, [])

  if (data.isRequestLoader)
    return <Spinner
      visible={data.isRequestLoader}
      textContent={'Loading...'}
      // textStyle={styles.spinnerTextStyle}
    />
  else
    return (
      <ScrollView >
        {
          data.subscriptionOrder.map(function (orderItem, index) {
            return <View style={[cardContainerStyle(colors), props.style]} key={index}>
              <View style={cardBodyStyle(colors)}>
                <View style={cardBodyContentStyle(colors)}>
                  <Text style={titleStyle(colors)}>Order ID: {orderItem.order_id}</Text>
                  <Text style={titleStyle(colors)}>Shop Name: {orderItem.shop_name}</Text>
                  <Text style={subTitleStyle(colors)}>Item Name: {orderItem.item_name}</Text>
                  <Text style={subTitleStyle(colors)}>Item Price: {orderItem.item_price}</Text>
                  <Text style={subTitleStyle(colors)}>Quantity: {orderItem.item_count + " " + orderItem.item_quantity_unit}</Text>
                  <Text style={titleStyle(colors)}>OrderStatus: {orderItem.order_status}</Text>
                </View>
                <Image
                  source={{
                    uri: orderItem.item_image,
                  }}
                  style={imageStyle(colors)}
                ></Image>
              </View>
            </View>
          })
        }
      </ScrollView>
    );
}


export default SubscriptionOrder;
