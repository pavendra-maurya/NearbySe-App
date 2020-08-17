import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import SplashScreen from './SplashScreen';
import SignInScreen from './SignInScreen';

const LoginStack = createStackNavigator();

const LoginStackScreen = ({navigation}) => (
    <LoginStack.Navigator headerMode='none' >
        <LoginStack.Screen name="SplashScreen" component={SplashScreen}/>
        <LoginStack.Screen name="SignInScreen" component={SignInScreen}/>
    </LoginStack.Navigator>
);

export default LoginStackScreen;