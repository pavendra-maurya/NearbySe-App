import React, { useEffect } from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import MainTabScreen from "../ShopScreen/MainTabScreen";
import SelectOnMap from "../ShopScreen/SelectOnMap";
import SupportScreen from "./SupportScreen";
import { DrawerContent } from "./DrawerContent";
import CreateSubscription from "../SubscriptionScreen/CreateSubscription";
import { createStackNavigator } from "@react-navigation/stack";
import CartItemsScreen from "../CartScreen/CartItemsScreen";
import DeliveryAddressScreen from "../CartScreen/DeliveryAddressScreen";
import DeliveryAddressSubscription from "../SubscriptionScreen/DeliveryAddressSubscription"
import { useTheme } from "@react-navigation/native";
import ReferFriend from "../DrawerPanel/ReferFriend";
import CheckoutScreen from "../CartScreen/CheckoutScreen";
import { HeaderBackButton } from '@react-navigation/stack';
import OrderItemScreen from "../OrderScreen/OrderItemScreen";
import NormalOrder from "../OrderScreen/NormalOrder";
import SubscriptionOrder from "../OrderScreen/SubscriptionOrder";
import Icon from "react-native-vector-icons/MaterialIcons";
import SearchLocation from "../ShopScreen/SearchLocation";
import { StyleSheet, Alert,View } from "react-native";
import { headerName } from "../../components/common/color";
import { fcmService } from '../../components/Notification/FCMService'
import { localNotificationService } from '../../components/Notification/LocalNotificationService'
import { REQUEST_UPDATE_DEVICE_TOKEN } from '../../redux/actions/actions'
import { useDispatch } from 'react-redux'

const RootStackNavigator = createStackNavigator();


const RootStackNavigatorScreen = (props) => {
  const { colors } = useTheme();
  const reduxDispatch = useDispatch();
  const updateToken = (token) => {
    reduxDispatch({ type: REQUEST_UPDATE_DEVICE_TOKEN, payload: { device_token: token } })
  }

  //Notification in Application

  useEffect(() => {

    fcmService.registerAppWithFCM()
    fcmService.register(onRegister, onNotification, onOpenNotification)
    localNotificationService.configure(onOpenNotification)

    function onRegister(token) {
      //console.log("Register new Token: ", token)
      updateToken(token)
    }

    function onNotification(notify) {
      //console.log("[App] onNotification: ", notify)
      const options = {
        soundName: 'default',
        playSound: true //,
        // largeIcon: 'ic_launcher', // add icon large for Android (Link: app/src/main/mipmap)
        // smallIcon: 'ic_launcher' // add icon small for Android (Link: app/src/main/mipmap)
      }
      localNotificationService.showNotification(
        0,
        notify.notification.title,
        notify.notification.body,
        notify,
        options
      )
    }
    function onOpenNotification(notify) {
      //console.log("[App] onOpenNotification: ", notify)
      //Alert.alert('A new FCM message arrived!', notify.body);
      props.navigation.navigate("NormalOrder")
    }
    return () => {
      console.log("[App] unRegister")
      fcmService.unRegister()
      localNotificationService.unregister()
    }
  }, [])


  return (
    <RootStackNavigator.Navigator
      initialRouteName="MainTabScreen"
      screenOptions={{
        headerStyle: { backgroundColor: colors.header },
        headerTintColor: "#fff",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <RootStackNavigator.Screen
        name="MainTabScreen"
        component={MainTabScreen}
        options={{ headerShown: false }}
      />
      <RootStackNavigator.Screen
        name="CreateSubscription"
        component={CreateSubscription}
        options={{

          title: "Create Subscription",
          headerTitleStyle: { alignSelf: "center" },
        }}
      />


      <RootStackNavigator.Screen
        name="SearchLocation"
        component={SearchLocation}
        options={{
          // title: "SearchLocation",
          title: "Search area and apartments",
          // headerShown:false,
          headerTitleStyle: { alignSelf: "center", fontSize: 16 },
        }}
      />

      <RootStackNavigator.Screen
        name="CartItemsScreen"
        component={CartItemsScreen}
        options={{
          //  title: "Shop's Item",
          title: "Cart Items",
          headerTitleStyle: { alignSelf: "center" },
        }}
      />

      <RootStackNavigator.Screen
        name="DeliveryAddressScreen"
        component={DeliveryAddressScreen}
        options={{
          // title: "Choose Delivery Address",
          title: "Delivery Address",
          headerTitleStyle: { alignSelf: "center" },
        }}
      />


      <RootStackNavigator.Screen
        name="DeliveryAddressSubscription"
        component={DeliveryAddressSubscription}
        options={{
          title: "Delivery Address",
          headerTitleStyle: { alignSelf: "center" },
        }}
      />


      <RootStackNavigator.Screen
        name="CheckoutScreen"
        component={CheckoutScreen}
        options={{
          headerLeft: ({ }) => (
            <HeaderBackButton tintColor={'white'} onPress={() => props.navigation.navigate("Cart")} />
          ),
          title: headerName,
          headerTitleStyle: { alignSelf: "center" },
        }}
      />

      <RootStackNavigator.Screen
        name="ReferFriend"
        component={ReferFriend}
        options={{
          //  title: "Refer to Friend",
          title: headerName,
          headerTitleStyle: { alignSelf: "center" },
        }}
      />

      <RootStackNavigator.Screen
        name="SupportScreen"
        component={SupportScreen}
        options={{
          //  title: "Support",
          title: headerName,
          headerTitleStyle: { alignSelf: "center" },
        }}
      />

      <RootStackNavigator.Screen
        name="OrderItemScreen"
        component={OrderItemScreen}
        options={{
          // title: "Order Item's Details",
          title: "Order Details",
          headerTitleStyle: { alignSelf: "center" },
        }}
      />

      <RootStackNavigator.Screen
        name="NormalOrder"
        component={NormalOrder}
        options={{
          // title: "Order Item's Details",
          title: "Order Details",
          headerTitleStyle: { alignSelf: "center" },
        }}
      />


      <RootStackNavigator.Screen
        name="SubscriptionOrder"
        component={SubscriptionOrder}
        options={{
          // title: "Order Item's Details",
          title: "Subscription Orders",
          headerTitleStyle: { alignSelf: "center" },
        }}
      />

      <RootStackNavigator.Screen
        name="SelectOnMap"
        component={SelectOnMap}
        options={{
          title: "Location",
          headerTitleStyle: { alignSelf: "center" },
        }}
      />
    </RootStackNavigator.Navigator>
  );
};


const RootDrawerNavigator = () => {

  const Drawer = createDrawerNavigator();
  return (
    <Drawer.Navigator drawerContent={(props) => <DrawerContent {...props} />}>
      <Drawer.Screen name="HomeDrawer" component={RootStackNavigatorScreen} />
    </Drawer.Navigator>
  );

};

export default RootDrawerNavigator;

const styles = StyleSheet.create({

  spinnerTextStyle: {
    color: '#FFF',
  },
});