import React, { useEffect} from 'react';
import { View, ScrollView, StyleSheet, TouchableOpacity, Text, Alert} from 'react-native';
import ShopDetailsCard from '../../components/ShopDetails/ShopDetailsCard'
import { useSelector, useDispatch } from 'react-redux'
import {
  REQUEST_FETCH_SHOP,
  REQUEST_FETCH_CART,
  REQUEST_UPDATE_SEARCH_LOACTION
} from '../../redux/actions/actions'
import Spinner from 'react-native-loading-spinner-overlay';
import AsyncStorage from "@react-native-community/async-storage";
import Geocoder from "react-native-geocoding";
import Geolocation from "@react-native-community/geolocation";
import { mapKey } from '../../app.json'
import RetryModel from '../../components/common/RetryModel'
import { useTheme } from '@react-navigation/native';
import {
  titleStyle,
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle
} from '../../components/common/color'


const ShopListScreen = (props) => {
  const { colors } = useTheme();
  const data = useSelector(state => state.reduxStateData)
  const dispatch = useDispatch();
  const [isLoader, setLoader] = React.useState(false)
  const [isRetry, setRetry] = React.useState(false)
  const [modalVisible, setModalVisible] = React.useState(true);

  const useEffectFunCall =() =>{
    setRetry(false)
    fetchLocation();
    if (data.searchLatitude !== 0)
      dispatch({
        type: REQUEST_FETCH_SHOP, payload: {
          "radius": data.searchRadious,
          "latitude": data.searchLatitude,
          "longitude": data.searchLongitude
        }
      })
    dispatch({ type: REQUEST_FETCH_CART })
  }

  const retryFun =(title, msg)=>{
    Alert.alert(
      title,
      msg,
      [
        {

        },
        { 
          text: "Retry", 
          onPress: () => useEffectFunCall() 
        }
      ],
      { cancelable: false }
    );
  }
  useEffect(() => {
    useEffectFunCall()
  }, [data.searchLatitude]);




  const fetchLocation = async () => {
    try {
      const SearchLocation = await AsyncStorage.getItem('defaultSearchLocation');
      if (SearchLocation != null) {
        const loactionData = JSON.parse(SearchLocation)
        dispatch({
          type: REQUEST_UPDATE_SEARCH_LOACTION, data: {
            address: loactionData.address,
            latitude: loactionData.latitude,
            longitude: loactionData.longitude
          }
        })
        setLoader(false)
      }
      else {
        getCurrentLocation()
      }
    } catch (e) {
      console.log(e);
    }
  }

  const saveTokenToLocal = async (currentLocation) => {
    try {
      await AsyncStorage.removeItem("defaultSearchLocation")
      await AsyncStorage.setItem("defaultSearchLocation", JSON.stringify({
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
        address: currentLocation.address,
        city: currentLocation.city,
        pincode: currentLocation.pincode
      }));
      dispatch({
        type: REQUEST_UPDATE_SEARCH_LOACTION, data: {
          address: currentLocation.address,
          latitude: currentLocation.latitude,
          longitude: currentLocation.longitude
        }
      })
    } catch (e) {
      console.log(e);
    }
  }

  const getCurrentLocation = () => {
    setLoader(true)
    Geocoder.init(mapKey)
    Geolocation.getCurrentPosition(
      (position) => {
        console.log("Printing gelocation fetchs 1 "+position)
        Geocoder.from(position.coords.latitude, position.coords.longitude)
          .then((json) => {
            console.log("Printing gelocation fetchs 2   "+json)
            let city = ""
            let pincode = ""
            const addressDetails = json.results[0]
            const addressComponent = addressDetails.formatted_address;
            const mapDetails = addressDetails.address_components.filter(obj => obj.types.indexOf("postal_code") >= 0 || obj.types.indexOf("locality") >= 0)
            if (mapDetails.length >= 2)
              if (mapDetails[0].types.indexOf("locality") >= 0) {
                city = mapDetails[0].long_name
                pincode = mapDetails[1].long_name
              }
              else {
                city = mapDetails[1].long_name
                pincode = mapDetails[0].long_name
              }
            CurrentLocation = {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              address: addressComponent,
              city: city,
              pincode: pincode
            }
            saveTokenToLocal(CurrentLocation)
          })
          .catch((error) => {
            console.warn(error)
            // retryFun("Click on retry","")
            setLoader(false)
            setRetry(true)
          });
      },
      (error) => {
        console.warn(error)
        // retryFun("Click on retry","")
        setLoader(false)
        setRetry(true)
      }, {
      enableHighAccuracy: false,
      timeout: 3000,
      maximumAge: 0
    },
    );
  }

  if(data.isRequestLoader || isLoader)
    return(  <Spinner
      visible={data.isRequestLoader || isLoader}
      textContent={'Loading...'}
      textStyle={styles.spinnerTextStyle}
    />)
    else if (isRetry){
      return(
        <RetryModel 
          retryModelVisible={modalVisible}
          msg="Please Click on Retry "
          retryFunCall={useEffectFunCall}
        />
      )
 
    }
  else
    return (
      <View style={styles.container}>
      
        {
          data.isRequestSuccess ?
            <ScrollView >
              {
                data.shopDetails.length > 0 ?
                  data.shopDetails.map(function (shop, index) {
                    return < TouchableOpacity key={index}
                      onPress={() => props.navigation.navigate("ShopItemScreen", {
                        shop_id: shop.shop_id
                      })
                      }>
                      <ShopDetailsCard style={styles.shopDetailsCard}  {...props} data={shop} />
                    </TouchableOpacity>
                  })
                  : <View style={[cardContainerStyle(colors),{padding:20,marginTop:150,borderWidth:0,elevation:0}]}>
                    <View style={cardBodyStyle(colors)}>
                      <View style={cardBodyContentStyle(colors)}>
                      <Text style={[titleStyle(colors), { fontSize: 22 }]} >
                        There is no shop at this location, please change the location.
                        
                      </Text>
                      </View>
                    </View>
                  </View>
              }
            </ScrollView>
            : null
        }
      </View>
    );
};

export default ShopListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  shopDetailsCard: {
    alignSelf: "stretch",
  },
  spinnerTextStyle: {
    color: '#FFF',
  },
});
