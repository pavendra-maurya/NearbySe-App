import React, { useState } from "react";
import { StyleSheet, View, Text } from "react-native";
import SubscriptionItemCard from "../../components/Subscription/CreateSubscription/SubscriptionItemCard";
import MaterialRadio from "../../components/Subscription/CreateSubscription/MaterialRadio";
import RepeatItemButton from "../../components/Subscription/CreateSubscription/RepeatItemButton";
import { useTheme } from '@react-navigation/native';
import DatePicker from 'react-native-datepicker';
import { titleStyle } from '../../components/common/color'

function CreateSubscription(props) {
  const [selectId, setSelectId] = useState(0)
  const [itemCount, setItemCount] = useState(1)
  const [startDate, setStartDate] = useState(new Date())
  const { colors } = useTheme();
  const itemData = props.route.params.data.itemData || {}
  const shopDetails = props.route.params.data.shopDetails || {}
  const dataFrequency = { 0: "everyday", 1: "weekdays", 2: "alternatedays", 3: "weekend" }

  const getFrequency = (id) => {
    return dataFrequency[id]
  }

  const selectRadioButton = (id) => {
    setSelectId(id)
  }

  const changeDateFormate = (dateInput) => {
    date = new Date(dateInput);
    let month = date.getMonth() + 1
    let days = date.getDate()
    if (days < 10)
      days = "0" + days
    if (month < 10)
      month = "0" + month

    return date.getFullYear() + "-" + month + "-" + days
  }
  const checkoutItems = () => {
    const data = {
      address_lat: 0,
      address_lng: 0,
      user_address: "",
      user_id: 0,
      user_phone: "",
      shop_id: shopDetails.shop_id,
      shop_name: shopDetails.shop_name || "",
      delivery_distance: shopDetails.delivery_distance,
      shop_latitude: shopDetails.shop_location.latitude,
      shop_longitude: shopDetails.shop_location.longitude,
      shop_description: shopDetails.shop_description || "",
      shop_image_url: shopDetails.shop_image_url || "",
      active:true,
      item_count: itemCount,
      item_description: itemData.item_details.item_description || "",
      item_image: itemData.item_details.item_image || "",
      item_name: itemData.item_details.item_name || "",
      item_price: itemData.item_price,
      item_selling_company: itemData.item_selling_company || "",
      item_quantity_unit: itemData.item_unit || "",
      shop_item_id: itemData.shop_item_id,
      end_date: "2099-01-01",
      start_date: changeDateFormate(startDate),
      frequency: getFrequency(selectId)
    }
    props.navigation.navigate("DeliveryAddressSubscription", { subscription_data: data })
  }
  const updateItemToCart = (value) => {
    setItemCount(value)
  }

  return (
    <View style={styles.container}>
      <SubscriptionItemCard
        style={styles.subscriptionItemCard}
        itemData={itemData}
        updateItemToCart={updateItemToCart}
        itemCount={itemCount}
      />
      <View style={styles.startEndContainer}>
          <View style={styles.startDateText}>
            <Text style={titleStyle(colors)} >Start Date</Text>
          </View>
          <View style={styles.datePicker}>
            <DatePicker
              date={startDate}
              mode="date"
              format="YYYY-MM-DD"
              minDate="2020-01-01"
              maxDate="2099-01-01"
              confirmBtnText="Confirm"
              cancelBtnText="Cancel"
              customStyles={{
                dateIcon: {
                  position: 'absolute',
                  left: 0,
                  top: 4,
                  marginLeft: 0,
                }
              }}
              onDateChange={date => setStartDate(date)}
            />
          </View>
      </View>
     
      <View style={styles.frequency}>
        <View style={styles.everyWeekday}>
          <View style={styles.frequencyDay}>
            <Text style={titleStyle(colors)}>EveryDay</Text>
            <MaterialRadio
              style={styles.materialRadio}
              selectRadioButton={selectRadioButton}
              index={0}
              selected={selectId === 0}
            />
          </View>
          <View style={styles.frequencyDay}>
            <Text style={titleStyle(colors)} >WeekDays</Text>
            <MaterialRadio
              style={styles.materialRadio}
              selectRadioButton={selectRadioButton}
              selected={selectId === 1}
              index={1}
            />
          </View>
        </View>
        <View style={styles.alternateWeekEnd}>
          <View style={styles.frequencyDay}>
            <Text style={titleStyle(colors)}>Alternate Days</Text>
            <MaterialRadio
              style={styles.materialRadio}
              selectRadioButton={selectRadioButton}
              index={2}
              selected={selectId === 2}
            />
          </View>
          <View style={styles.frequencyDay}>
            <Text style={titleStyle(colors)} >WeekEnd Only</Text>
            <MaterialRadio
              style={styles.materialRadio}
              selectRadioButton={selectRadioButton}
              index={3}
              selected={selectId === 3}
            />
          </View>
        </View>
      </View>
      <RepeatItemButton
      
        style={[styles.subscribeButton, { backgroundColor: colors.header }]}
        checkoutItem={checkoutItems}
      />

    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  subscriptionItemCard: {
    alignSelf: "stretch",
    marginTop: 1,
    marginBottom: 1
  },
  startEndContainer: {
    flexDirection: "row",
    alignSelf: "stretch",
    marginBottom: 1,
    marginTop: 10,
    backgroundColor: "#FFF"
  },
  startDateText: {
    flex: 0.5,
    alignItems: "center",
    justifyContent: "center"
  },
  datePicker: {
    flex: 0.5,
    alignItems: "center"
  },


  frequency: {
    flexDirection: "row",
    flex: 1,
    alignSelf: "stretch",
    marginTop: 1,
    marginBottom: 1,
    backgroundColor: "#fff",
    
  },
  everyWeekday: {
    flex: 0.5,
  },
  frequencyDay: {
    flex: 0.5,
    flexDirection: "row-reverse",
    justifyContent: "center",
    alignItems: "center",
    padding:5
  },
  alternateWeekEnd: {
    flex: 0.5,
  },
  materialRadio: {
    height: 40,
    width: 40,
    
  },

  subscribeButton: {
    height: 60,
    position: "relative",
    bottom: 0,
    right: 0,
    left: 0
  }
});

export default CreateSubscription;
