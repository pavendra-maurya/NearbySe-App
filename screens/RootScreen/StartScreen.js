import React, { useEffect } from "react";
import { View, StyleSheet } from "react-native";
import {
  NavigationContainer,
  DefaultTheme as NavigationDefaultTheme,
  DarkTheme as NavigationDarkTheme,
} from "@react-navigation/native";
import RootDrawerNavigator from "../DrawerPanel/RootDrawerNavigator";
import Spinner from 'react-native-loading-spinner-overlay';
import ProfileUpdate from '../RootScreen/ProfileUpdate'
import {
  Provider as PaperProvider,
  DefaultTheme as PaperDefaultTheme,
  DarkTheme as PaperDarkTheme,
} from "react-native-paper";

import SplashScreen from './SplashScreen';
import SignInScreen from './SignInScreen';
import { AuthContext } from "../../components/context";
import AsyncStorage from "@react-native-community/async-storage";
import { createStackNavigator } from "@react-navigation/stack";
import {
  REQUEST_SET_TOKEN,
  REQUEST_UPDATE_SEARCH_LOACTION,
  REQUEST_FETCH_PROFILE
} from '../../redux/actions/actions'
import { useDispatch } from 'react-redux'
import UserLocationMap from '../ProfileScreen/UserMap'
import AddNewAddressScreen from '../ProfileScreen/AddNewAddressScreen'


const LoginStack = createStackNavigator();

const LoginStackScreen = () => (
  <LoginStack.Navigator headerMode='none' initialRouteName="SplashScreen" >
    <LoginStack.Screen name="SplashScreen" component={SplashScreen} />
    <LoginStack.Screen name="SignInScreen" component={SignInScreen} />
  </LoginStack.Navigator>
);

const StartScreen = () => {

  const reduxDispatch = useDispatch();
  const RootStackNavigator = createStackNavigator();
  const [isDarkTheme, setIsDarkTheme] = React.useState(false);
  const initialLoginState = { isLoading: true, userToken: null, userName: null, newUser: false };

  const CustomDefaultTheme = {
    ...NavigationDefaultTheme,
    ...PaperDefaultTheme,
    colors: {
      ...NavigationDefaultTheme.colors,
      ...PaperDefaultTheme.colors,
      background: "#fff",
      header: "#00AD9F",
      text: "#737373",
      title: "#737373",
      subTitile: "#737373",
      imageBackgroundColor: "#fff",
      footerInactiveColor: "#737373",
      fontFamily: "Arial",
    },
  };

  const CustomDarkTheme = {
    ...NavigationDarkTheme,
    ...PaperDarkTheme,
    colors: {
      ...NavigationDarkTheme.colors,
      ...PaperDarkTheme.colors,
      background: "#333333",
      header: "#737373",
      text: "#ffffff",
      title: "#9A9A9A",
      subTitile: "#9A9A9A",
      imageBackgroundColor: "#fff",
      footerInactiveColor: "#9A9A9A",
      fontFamily: "roboto",
    },
  };

  const theme = isDarkTheme ? CustomDarkTheme : CustomDefaultTheme;

  const loginReducer = (prevState, action) => {
    switch (action.type) {
      case "RETRIEVE_TOKEN":
        return {
          ...prevState,
          userToken: action.token,
          newUser: action.newUser,
          isLoading: false,
        };
      case "LOGIN":
        return {
          ...prevState,
          userToken: action.token,
          userName: action.id,
          isLoading: false,
          newUser: action.newUser,
        };
      case "LOGOUT":
        return {
          ...prevState,
          userName: null,
          userToken: null,
          isLoading: false,
          newUser: false
        };

      case "SET_NEW_USER":
        return {
          ...prevState,
          newUser: action.newUser,
        };
    }
  };



  const [loginState, dispatch] = React.useReducer(loginReducer, initialLoginState);

  const setNewUser = (newUser) => {
    dispatch({ type: "SET_NEW_USER", newUser: newUser });
  }

  const authContext = React.useMemo(
    () => ({
      signIn: async (mobileNumber, userToken, newUser) => {
        try {
          await AsyncStorage.setItem("userDetails", JSON.stringify({ "userToken": userToken, "newUser": newUser.toString() }));
        } catch (e) {
          console.log(e);
        }
        dispatch({ type: "LOGIN", id: mobileNumber, token: userToken, newUser: newUser });
      },
      signOut: async () => {
        try {
          dispatch({ type: "LOGOUT" });
          await AsyncStorage.removeItem("userDetails");
          console.log("Deleting/Removing token id ")
        } catch (e) {
          console.log("Error in removing token method "+e);
          return false;
        }


      },
      toggleTheme: () => {
        setIsDarkTheme((isDarkTheme) => !isDarkTheme);
      },
    }),
    []
  );


  useEffect(() => {
    setTimeout(async () => {
      let userToken = null;
      let newUser = false;
      try {
        // uncomment for  to Login
        console.log("Fecting user  token id ")
        let userDetails = await AsyncStorage.getItem("userDetails");
        userDetails = JSON.parse(userDetails)
        // userToken = userDetails.userToken;
        // newUser = userDetails.newUser;
        // newUser = (newUser == 'true')
        // Delete this hard coded value
         userToken = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI4OTM5MzI1ODEwIiwic2NvcGVzIjoiUk9MRV9TRUxMRVIsUk9MRV9VU0VSIiwiaWF0IjoxNTkxNDMzODk0LCJleHAiOjE2MjI1Mzc4OTR9.HRg0XpKwSmRxN3c4bPZ1ckLL7vELAU52mbWhu77xhKE";
        reduxDispatch({ type: REQUEST_SET_TOKEN, data: userToken })

        const SearchLocation = await AsyncStorage.getItem('defaultSearchLocation');
        if (SearchLocation != null) {
          const loactionData = JSON.parse(SearchLocation)
          reduxDispatch({
            type: REQUEST_UPDATE_SEARCH_LOACTION, data: {
              address: loactionData.address,
              latitude: loactionData.latitude,
              longitude: loactionData.longitude
            }
          })
        }
        reduxDispatch({ type: REQUEST_FETCH_PROFILE })
      } catch (e) {
        console.log(e);
      }
      dispatch({ type: "RETRIEVE_TOKEN", token: userToken, newUser: newUser });
    }, 1000);

  }, []);

  if (loginState.isLoading) {
    return (
      <View>
        <Spinner visible={true} textContent={'Loading...'} textStyle={styles.spinnerTextStyle} />
      </View>
    );
  }

  return (
    <PaperProvider theme={theme}>
      <AuthContext.Provider value={authContext}>
        <NavigationContainer theme={theme}>
          {loginState.userToken !== null ?
            loginState.newUser ?
              <ProfileUpdate setNewUser={setNewUser} />
              :
              <RootStackNavigator.Navigator initialRouteName={RootDrawerNavigator} headerMode="none"  >
                <RootStackNavigator.Screen name="RootDrawerNavigator" component={RootDrawerNavigator} />
                <RootStackNavigator.Screen name="UserLocationMap" component={UserLocationMap} />
                <RootStackNavigator.Screen name="AddNewAddressScreen" component={AddNewAddressScreen} />
              </RootStackNavigator.Navigator>
            :
            <LoginStackScreen />
          }
        </NavigationContainer>
      </AuthContext.Provider>
    </PaperProvider>
  );
};

export default StartScreen;
const styles = StyleSheet.create({
  spinnerTextStyle: {
    color: '#FFF',
  }
})