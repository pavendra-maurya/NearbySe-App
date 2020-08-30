import React, { Component } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import PrimaryButton from '../common/PrimaryButton'
import { useTheme } from '@react-navigation/native';
import {
  titleStyle,
  subTitleStyle,
  imageStyle,
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle
} from '../../components/common/color'


function SubscribedItemsListCard(props) {
  const { colors } = useTheme();
  const itemData = props.itemData;
  return (
    <View style={[cardContainerStyle(colors), props.style]}>
      <View style={cardBodyStyle(colors)}>
        <View style={cardBodyContentStyle(colors)}>
          <Text style={titleStyle(colors)} >Item Name: {itemData.item_name}</Text>
          <Text style={subTitleStyle(colors)} >Scheduled : {
            itemData.active ?
              itemData.frequency.replace(/^\w/, c => c.toUpperCase())
              : "Stopped"
          }</Text>
          <Text style={subTitleStyle(colors)}>Item Count: {itemData.item_count}</Text>
        </View>
        <Image
        loadingIndicatorSource={ require('../../assets/images/progress.png')}
          source={{
            uri: itemData.item_image
          }}
          style={imageStyle(colors)}
        ></Image>
      </View>
      <View style={styles.actionBody}>
        {
          itemData.active == true ?
            <PrimaryButton
              name={"Pause"}
              funCall={() => { props.updateApiCall(itemData.subscription_id, false) }}
              // alert_title={"Subscription"}
              alert_msg={"Are you sure? you want to pasue !!"}
              {...props}
            />
            :
            <PrimaryButton
              name={"Start"}
              buttonColor={"blue"}
              funCall={() => { props.updateApiCall(itemData.subscription_id, true) }}
              {...props}
            />

        }

        <PrimaryButton
          name={"Delete"}
          alert_msg={"Are you sure? you want to delete !!"}
          funCall={() => { props.deleteApiCall(itemData.subscription_id) }}
          {...props}
        />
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

export default SubscribedItemsListCard;
