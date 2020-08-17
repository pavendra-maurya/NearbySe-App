import React, { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import {
  NavigationContainer,
  DefaultTheme as NavigationDefaultTheme,
  DarkTheme as NavigationDarkTheme,
} from "@react-navigation/native";
import RootDrawerNavigator from "../DrawerPanel/RootDrawerNavigator";
import {
  Provider as PaperProvider,
  DefaultTheme as PaperDefaultTheme,
  DarkTheme as PaperDarkTheme,
} from "react-native-paper";
import LoginStackScreen from "./LoginStackScreen";
import { AuthContext } from "../../components/context";
import AsyncStorage from "@react-native-community/async-storage";
import { createStackNavigator } from "@react-navigation/stack";
import { REQUEST_SET_TOKEN, 
  REQUEST_UPDATE_SEARCH_LOACTION, 
  REQUEST_FETCH_PROFILE 
} from '../../redux/actions/actions'
import { useDispatch } from 'react-redux'
import UserLocationMap from '../ProfileScreen/UserMap'
import AddNewAddressScreen from '../ProfileScreen/AddNewAddressScreen'

const StartScreen = () => {

  const reduxDispatch = useDispatch();
  const RootStackNavigator = createStackNavigator();
  const [isDarkTheme, setIsDarkTheme] = React.useState(false);
  const initialLoginState = {
    isLoading: true,
    userName: null,
    userToken: null,
  };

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
          isLoading: false,
        };
      case "LOGIN":
        return {
          ...prevState,
          userName: action.id,
          userToken: action.token,
          isLoading: false,
        };
      case "LOGOUT":
        return {
          ...prevState,
          userName: null,
          userToken: null,
          isLoading: false,
        };
    }
  };

  const [loginState, dispatch] = React.useReducer(
    loginReducer,
    initialLoginState
  );

  const authContext = React.useMemo(
    () => ({
      signIn: async (mobileNumber, userToken) => {
        try {
          await AsyncStorage.setItem("userToken", userToken);
        } catch (e) {
          console.log(e);
        }
        dispatch({ type: "LOGIN", id: mobileNumber, token: userToken });
      },
      signOut: async () => {
        try {
          await AsyncStorage.removeItem("userToken");
        } catch (e) {
          console.log(e);
        }

        dispatch({ type: "LOGOUT" });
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
      try {
        // uncomment for  to Login
        userToken = await AsyncStorage.getItem('userToken');
       // Delete this hard coded value

       // userToken = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI4OTM5MzI1ODEwIiwic2NvcGVzIjoiUk9MRV9TRUxMRVIsUk9MRV9VU0VSIiwiaWF0IjoxNTkxNDMzODk0LCJleHAiOjE2MjI1Mzc4OTR9.HRg0XpKwSmRxN3c4bPZ1ckLL7vELAU52mbWhu77xhKE";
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
      dispatch({ type: "RETRIEVE_TOKEN", token: userToken });
    }, 1000);
  }, []);

  if (loginState.isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  


  return (
    <PaperProvider theme={theme}>
      <AuthContext.Provider value={authContext}>
        <NavigationContainer theme={theme}>
          {loginState.userToken !== null ? (
            <RootStackNavigator.Navigator
              initialRouteName={RootDrawerNavigator}
              headerMode="none"
            >
              <RootStackNavigator.Screen
                name="RootDrawerNavigator"
                component={RootDrawerNavigator}
              />
              <RootStackNavigator.Screen
                name="UserLocationMap"
                component={UserLocationMap}
              />
              <RootStackNavigator.Screen
                name="AddNewAddressScreen"
                component={AddNewAddressScreen}
              />
            </RootStackNavigator.Navigator>
          ) : (
              <LoginStackScreen />
            )}
        </NavigationContainer>
      </AuthContext.Provider>
    </PaperProvider>
  );
};


export default StartScreen;
