import { fcmService } from './FCMService'
import { localNotificationService } from './LocalNotificationService'
import { Alert, Text } from 'react-native';
import React, { useEffect } from "react";
import { useDispatch } from 'react-redux'
import { REQUEST_UPDATE_DEVICE_TOKEN } from '../../redux/actions/actions'
import { View } from 'react-native-animatable';

const NotificationService = () => {

  const reduxDispatch = useDispatch();
  const  updateToken =(token)=>{
        reduxDispatch({type:REQUEST_UPDATE_DEVICE_TOKEN, payload:{device_token:token}})
   }
 

  useEffect(() => {

    fcmService.registerAppWithFCM()
    fcmService.register(onRegister, onNotification, onOpenNotification)
    localNotificationService.configure(onOpenNotification)

    function onRegister(token) {
     // console.log("Register new Token: ", token)
      updateToken(token)
    }

    function onNotification(notify) {
      console.log("[App] onNotification: ", notify)
      const options = {
        soundName: 'default',
        playSound: true //,
        // largeIcon: 'ic_launcher', // add icon large for Android (Link: app/src/main/mipmap)
        // smallIcon: 'ic_launcher' // add icon small for Android (Link: app/src/main/mipmap)
      }
      localNotificationService.showNotification(
        0,
        notify.title,
        notify.body,
        notify,
        options
      )
    }
    function onOpenNotification(notify) {
      //console.log("[App] onOpenNotification: ", notify)
      Alert.alert('A new FCM message arrived!', notify.body);
    }
    return () => {
      console.log("[App] unRegister")
      fcmService.unRegister()
      localNotificationService.unregister()
    }
  },[])

  return null
}

export default NotificationService
