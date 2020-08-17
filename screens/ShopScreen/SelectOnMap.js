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
import {  useDispatch } from 'react-redux'
import AsyncStorage from "@react-native-community/async-storage";
import Spinner from "react-native-loading-spinner-overlay";
import { REQUEST_UPDATE_SEARCH_LOACTION } from "../../redux/actions/actions";
console.disableYellowBox = true;

const MapContainer = (props) => {
  const dispatch = useDispatch();

  const [region, setRegion] = useState({ latitude: 0.0, longitude: 0.0, latitudeDelta: 0.003, longitudeDelta: 0.003 })
  const [areaAddress, setAreaAddress] = useState("")
  const [userAddressDetails, setUserAddressDetails] = useState({
    city: "",
    pincode: ""
  })
  const [loading, setLoading] = useState(true)
  const [isLoader, setLoader] = useState(false)
  const [isMapReady, setMapReady] = useState({ isMapReady: false, marginTop: 1 })
  const [regionChangeProgress, setRegionChangeProgress] = useState(false)

  useEffect(() => {
    Geocoder.init(mapKey)
    const params = props.route.params.position
    setRegion({
      latitude: params.latitude,
      longitude: params.longitude,
      latitudeDelta: 0.003,
      longitudeDelta: 0.003,
    })
    setUserAddressDetails({
      city: props.route.params.city,
      pincode: props.route.params.pincode
    })
    setAreaAddress(props.route.params.address)
    setLoading(false)
  }, [])

  const saveTokenToLocal = async () => {
    try {
      setLoader(true)
      await AsyncStorage.removeItem("defaultSearchLocation")
      await AsyncStorage.setItem("defaultSearchLocation", JSON.stringify({
        latitude: region.latitude,
        longitude: region.longitude,
        address: areaAddress,
        city: userAddressDetails.city,
        pincode: userAddressDetails.pincode
      }));
      updateLocation()
    } catch (e) {
      console.log(e);
    }
  }

  const updateLocation = ()=>{
    dispatch({
      type: REQUEST_UPDATE_SEARCH_LOACTION, data: {
        address: areaAddress,
        latitude: region.latitude,
        longitude: region.longitude
      }
    })
    props.navigation.navigate("Home")
  }

  const getAddressByCoordinate = (position) => {
    Geocoder.from(position.latitude, position.longitude)
      .then((json) => {
        let city = ""
        let pincode = ""
        const addressDetails = json.results[0]
        const addressComponent = addressDetails.formatted_address;
        setAreaAddress(addressComponent)
        setRegionChangeProgress(false)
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
          setUserAddressDetails({
          city:city,
          pincode:pincode
        })
      })
      .catch((error) => console.warn(error));
  }

  const onMapReady = () => {
    setMapReady({ isMapReady: true, marginTop: 0 });
  }

  const onRegionChange = region => {
    setRegion(region)
    setRegionChangeProgress(true)
    getAddressByCoordinate(region)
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
          <Text style={{ fontSize: 16, fontWeight: "bold", fontFamily: "roboto", marginBottom: 10 }}>Move map or drag marker for location</Text>
          <Text style={{ fontSize: 10, color: "#999" }}>LOCATION</Text>
          <Text numberOfLines={4} style={{ fontSize: 12, paddingVertical: 10, borderBottomColor: "silver", borderBottomWidth: 0.5 }}>
            {!regionChangeProgress ? areaAddress : "Identifying Location..."}</Text>
          <View style={styles.btnContainer}>
            <Button
              title="Save Adrress"
              disabled={regionChangeProgress}
              onPress={saveTokenToLocal}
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
    bottom: 150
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
