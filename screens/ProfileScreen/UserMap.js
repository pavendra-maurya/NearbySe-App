import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Button,
  ActivityIndicator
} from "react-native";
import MapView from "react-native-maps";
import Geocoder from "react-native-geocoding";
import { mapKey } from '../../app.json'
import AsyncStorage from "@react-native-community/async-storage";
import { useSelector, useDispatch } from 'react-redux'
import { REQUEST_ADD_USER_ADDRESS, REQUEST_UPDATE_USER_ADDRESS, REQUEST_UPDATE_SEARCH_LOACTION } from "../../redux/actions/actions";
import Spinner from "react-native-loading-spinner-overlay";
console.disableYellowBox = true;

const MapContainer = (props) => {
  const [region, setRegion] = useState({ latitude: 0.0, longitude: 0.0, latitudeDelta: 0.003, longitudeDelta: 0.003 })
  const [areaAddress, setAreaAddress] = useState("")
  const [userAddressDetails, setUserAddressDetails] = useState({
    address_id: 0,
    address: "",
    landmark: "",
    city: "",
    phone: "",
    pincode: "",
    isUpdateRequest: false,
    action: ""
  })
  const [loading, setLoading] = useState(true)
  const [isLoader, setLoader] = useState(false)
  const [isMapReady, setMapReady] = useState({ isMapReady: false, marginTop: 1 })
  const [regionChangeProgress, setRegionChangeProgress] = useState(false)
  const data = useSelector((state) => state.reduxStateData);
  let clickFunCall = ""
  const dispatch = useDispatch();

  useEffect(() => {
    Geocoder.init(mapKey)
    const params = props.route.params
    setRegion({
      latitude: params.latitude,
      longitude: params.longitude,
      latitudeDelta: 0.003,
      longitudeDelta: 0.003,
    })
    setUserAddressDetails({
      address: params.address,
      landmark: params.landmark,
      city: params.city,
      phone: params.phone,
      pincode: params.pincode,
      address_id: params.address_id,
      isUpdateRequest: params.isUpdateRequest,
      action: params.action
    })
    setAreaAddress(params.area)
    setLoading(false)
  }, [])


  const saveTokenToLocal = async () => {
    try {
      await AsyncStorage.removeItem("defaultSearchLocation")
      await AsyncStorage.setItem("defaultSearchLocation", JSON.stringify({
        latitude: region.latitude,
        longitude: region.longitude,
        address: areaAddress,
        city: userAddressDetails.city,
        pincode: userAddressDetails.pincode
      }));
      dispatch({
        type: REQUEST_UPDATE_SEARCH_LOACTION, data: {
          address: areaAddress,
          latitude: region.latitude,
          longitude: region.longitude
        }
      })
    } catch (e) {
      console.log(e);
    }
  }


  const getAddressByCoordinate = (position) => {
    Geocoder.from(position.latitude, position.longitude)
      .then((json) => {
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

        setAreaAddress(addressComponent)
        setUserAddressDetails({
          address_id: userAddressDetails.address_id,
          address: userAddressDetails.address,
          landmark: userAddressDetails.landmark,
          phone: userAddressDetails.phone,
          isUpdateRequest: userAddressDetails.isUpdateRequest,
          action: userAddressDetails.action,
          city: city,
          pincode: pincode
        })
        setRegionChangeProgress(false)
      })
      .catch((error) => console.warn(error));
  }

  const saveLocation = () => {
    saveTokenToLocal()
    dispatch({
      type: REQUEST_ADD_USER_ADDRESS, payload: {
        address: userAddressDetails.address,
        area: areaAddress,
        city: userAddressDetails.city,
        landmark: userAddressDetails.landmark,
        latitude: region.latitude,
        longitude: region.longitude,
        phone: userAddressDetails.phone,
        pincode: userAddressDetails.pincode
      }
    })
    setLoader(true)

  }

  const updateLocation = () => {
    saveTokenToLocal()
    dispatch({
      type: REQUEST_UPDATE_USER_ADDRESS, id: userAddressDetails.address_id, payload: {
        address: userAddressDetails.address,
        area: areaAddress,
        city: userAddressDetails.city,
        landmark: userAddressDetails.landmark,
        latitude: region.latitude,
        longitude: region.longitude,
        phone: userAddressDetails.phone,
        pincode: userAddressDetails.pincode,
        user_address_id: userAddressDetails.address_id
      }
    })
    setLoader(true)
  }

  const onMapReady = () => {
    setMapReady({ isMapReady: true, marginTop: 0 });
  }

  const onRegionChange = region => {
    setRegion(region)
    setRegionChangeProgress(true)
    getAddressByCoordinate(region)
  }

  if (userAddressDetails.isUpdateRequest == true) {
    clickFunCall = updateLocation
    if (isLoader == true && data.isRequestPutLoader == false) {
      props.navigation.navigate("AddressListScreen")
    }
  }
  else {
    clickFunCall = saveLocation
    if (isLoader == true && data.isRequestPostLoader == false) {
      console.log(userAddressDetails.action)
      if (userAddressDetails.action === "checkout")
        props.navigation.navigate('HomeDrawer',
          {
            screen: 'DeliveryAddressScreen',
            initial: false,
          }
        )

      if (userAddressDetails.action === "schedule")
        props.navigation.navigate('HomeDrawer',
          {
            screen: 'DeliveryAddressSubscription',
            initial: false,
          }
        )
      if (userAddressDetails.action === "create")
        props.navigation.navigate("AddressListScreen")
    }
  }

  if (loading) {
    return (
      <View style={styles.spinnerView}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  } else {
    return (
      <View style={styles.container}>
        <Spinner
          visible={isLoader}
          textContent={"Loading..."}
          textStyle={styles.spinnerTextStyle}
        />
        <View style={{ flex: 2 }}>
          {!!region.latitude && !!region.longitude &&
            <MapView
              style={{ ...styles.map, marginTop: isMapReady.marginTop }}
              initialRegion={region}
              showsUserLocation={true}
              onMapReady={onMapReady}
              minZoomLevel={15}
              onRegionChangeComplete={onRegionChange}
            >
              <MapView.Marker
                coordinate={region}
                title={"Your Location"}
                draggable
                onDragEnd={(e) => {
                  const coordinate = e.nativeEvent.coordinate;
                  setRegion({
                    latitude: coordinate.latitude,
                    longitude: coordinate.longitude,
                    latitudeDelta: 0.003,
                    longitudeDelta: 0.003,
                  })
                  setRegionChangeProgress(true)
                  getAddressByCoordinate(coordinate)
                }}

              />
            </MapView>
          }
        </View>
        <View style={styles.deatilSection}>
          <Text style={{ fontSize: 16, fontWeight: "bold", fontFamily: "roboto", marginBottom: 20 }}>Move map or drag marker for location</Text>
          <Text style={{ fontSize: 10, color: "#999" }}>LOCATION</Text>
          <Text numberOfLines={4} style={{ fontSize: 14, paddingVertical: 10, borderBottomColor: "silver", borderBottomWidth: 0.5 }}>
            {!regionChangeProgress ? areaAddress : "Identifying Location..."}</Text>
          <View style={styles.btnContainer}>
            <Button
              title="Save Adrress"
              disabled={regionChangeProgress}
              onPress={clickFunCall}
            >
            </Button>
          </View>
        </View>
      </View>
    );
  }
}



export default MapContainer;


const styles = StyleSheet.create({
  container: {
    display: "flex",
    height: Dimensions.get("screen").height,
    width: Dimensions.get("screen").width
  },
  map: {
    flex: 1
  },
  mapMarker: {
    fontSize: 40,
    color: "red"
  },
  deatilSection: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 10,
    display: "flex",
    justifyContent: "flex-start",
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 100
  },
  spinnerView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  spinnerTextStyle: {
    color: '#FFF',
  },
  btnContainer: {
    width: Dimensions.get("window").width - 20,
  }
});
