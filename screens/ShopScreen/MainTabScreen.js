import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/Ionicons';
import LocationIcon from 'react-native-vector-icons/MaterialIcons';
import OrderIcon from 'react-native-vector-icons/MaterialCommunityIcons';
import ShopListScreen from './ShopListScreen';
import ShopItemScreen from './ShopItemScreen'
import CartShopListScreen from '../CartScreen/CartShopListScreen';
import SubscriptionScreen from '../SubscriptionScreen/SubscriptionScreen'
import ScheduleIcon from 'react-native-vector-icons/MaterialIcons';
import { useTheme } from '@react-navigation/native';
import AddressListScreen from '../ProfileScreen/AddressListScreen';
import OrderListScreen from '../OrderScreen/OrderListScreen';
import ProfileScreen from '../ProfileScreen/ProfileScreen'
import { headerName } from '../../components/common/color'
import { useSelector, useDispatch } from 'react-redux'


const ShopListStack = createStackNavigator();
const Tab = createBottomTabNavigator();

const MainTabScreen = () => {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      initialRouteName="Home"
      backBehavior="initialRoute"
      barStyle={{ backgroundColor: colors.background }}
      tabBarOptions={{
        activeTintColor: colors.header,
        inactiveTintColor: colors.text,
        keyboardHidesTabBar: true
      }}
      key
    >
      <Tab.Screen
        name="Home"
        component={ShopListStackScreen}
        options={{
          tabBarLabel: 'Home',
          unmountOnBlur: true,
          tabBarIcon: ({ color }) => (
            <Icon name="ios-home" color={color} size={26} />
          ),
        }}

      />
      <Tab.Screen
        name="Schedule"
        component={ScheduleScreen}
        options={{
          tabBarLabel: 'Subscriptions',
          unmountOnBlur: true,
          tabBarIcon: ({ color }) => (
            <ScheduleIcon name="schedule" color={color} size={26} />
          ),
        }}
      />

      <Tab.Screen
        name="Order"
        component={OrderStackScreen}
        options={{
          tabBarLabel: 'Orders',
          unmountOnBlur: true,
          tabBarIcon: ({ color }) => (
            <OrderIcon name="reorder-horizontal" color={color} size={26} />
          )
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartStackScreen}
        options={{
          tabBarLabel: 'Cart',
          unmountOnBlur: true,
          tabBarIcon: ({ color }) => (
            <Icon name="md-cart" color={color} size={26} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStackScreen}
        options={{
          tabBarLabel: 'Account',
          unmountOnBlur: true,
          tabBarIcon: ({ color }) => (
            <Icon name="ios-person" color={color} size={26} />
          )
        }}
      />
    </Tab.Navigator>
  )
}

export default MainTabScreen;

const ShopListStackScreen = ({ navigation }) => {

  const data = useSelector(state => state.reduxStateData)
  const location = data.shopSearchAddress
  const { colors } = useTheme();
  return (

    <ShopListStack.Navigator screenOptions={{
      headerStyle: { backgroundColor: colors.header },
      headerTintColor: '#fff', headerTitleStyle: { fontWeight: 'bold' }
    }} >
      <ShopListStack.Screen name="ShopListScreen" component={ShopListScreen} options={{
        title: location,
        headerTitleStyle: { alignSelf: 'center', fontSize: 14 },
        headerLeft: () => (
          <Icon.Button name="ios-menu" size={25}
            backgroundColor={colors.header} onPress={() => navigation.openDrawer()}></Icon.Button>
        ),
        headerRight: () => (
          <LocationIcon name="mode-edit" size={25} style={{ marginRight: 10 }}
            color="white"
            onPress={() => navigation.navigate("SearchLocation")} />
        )
      }} />
      <ShopListStack.Screen name="ShopItemScreen" component={ShopItemScreen}
        options={{
          headerTitleStyle: { alignSelf: 'center' },
          title: "Select Items"
          // title: headerName,
        }}
      />
    </ShopListStack.Navigator>);
}

const OrderStack = createStackNavigator();
const OrderStackScreen = () => {
  const { colors } = useTheme();
  return (
    <OrderStack.Navigator initialRouteName={OrderListScreen}
      screenOptions={{
        headerStyle: { backgroundColor: colors.header },
        headerTintColor: '#fff', headerTitleStyle: { fontWeight: 'bold' }
      }}
    >
      <OrderStack.Screen name="OrderListScreen" component={OrderListScreen}
        options={{
          headerTitleStyle: { alignSelf: 'center' },
          // title: "Orders"
          title: "Your Orders"
        }}
      />
    </OrderStack.Navigator>
  );
};


const ProfileStack = createStackNavigator();
const ProfileStackScreen = () => {

  const { colors } = useTheme();
  return (
    <ProfileStack.Navigator initialRouteName={ProfileScreen}
      screenOptions={{
        headerStyle: { backgroundColor: colors.header },
        headerTintColor: '#fff', headerTitleStyle: { fontWeight: 'bold' }
      }}
    >
      <ProfileStack.Screen name="ProfileScreen" component={ProfileScreen}
        options={{
          headerTitleStyle: { alignSelf: 'center' },
          // title: "Profile"
          title: headerName,
        }}
      />
      <ProfileStack.Screen name="AddressListScreen" component={AddressListScreen}
        options={{
          headerTitleStyle: { alignSelf: 'center' },
          // title: "Address List"
          title: headerName,
        }}
      />
    </ProfileStack.Navigator>
  );
};



const CartStack = createStackNavigator();
const CartStackScreen = () => {

  const { colors } = useTheme();
  return (
    <CartStack.Navigator initialRouteName="CartStackScreen"
      screenOptions={{
        headerStyle: { backgroundColor: colors.header },
        headerTintColor: '#fff', headerTitleStyle: { fontWeight: 'bold' }
      }}
    >
      <CartStack.Screen name="CartStackScreen" component={CartShopListScreen}
        options={{
          headerTitleStyle: { alignSelf: 'center' },
          title: "Your Carts",
        }}
      />
    </CartStack.Navigator>
  );
};

const ScheduleStack = createStackNavigator();
const ScheduleScreen = () => {

  const { colors } = useTheme();
  return (
    <ScheduleStack.Navigator initialRouteName="ScheduleStackScreen"
      screenOptions={{
        headerStyle: { backgroundColor: colors.header },
        headerTintColor: '#fff', headerTitleStyle: { fontWeight: 'bold' }
      }}
    >
      <ScheduleStack.Screen name="ScheduleStackScreen" component={SubscriptionScreen}
        options={{
          headerTitleStyle: { alignSelf: 'center' },
          title: "Subscriptions",
        }}
      />
    </ScheduleStack.Navigator>
  );
};