import React, { useState, useEffect } from "react";
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    Button,
    ActivityIndicator
} from "react-native";
import MapView from "react-native-maps";
import Geocoder from "react-native-geocoding";
import { mapKey } from '../../app.json'
import AsyncStorage from "@react-native-community/async-storage";
import { useSelector, useDispatch } from 'react-redux'
import { REQUEST_ADD_USER_ADDRESS , REQUEST_UPDATE_USER_ADDRESS} from "../../redux/actions/actions";
import Geolocation from "@react-native-community/geolocation";

console.disableYellowBox = true;


const MapContainer = (props) => {

    const [region, setRegion] = useState({ latitude: 0.0, longitude: 0.0, latitudeDelta: 0.003, longitudeDelta: 0.003 })
    const [areaAddress, setAreaAddress] = useState("")
    const [address_id, setAddressId] = useState(0)
    const [isUpdateRequest, setIsUpdateRequest] = useState(false)
    const [ loading, setLoading] = useState(true)
    const [isMapReady, setMapReady] = useState({ isMapReady: false, marginTop: 1 })
    const [regionChangeProgress, setRegionChangeProgress] = useState(false)
    const [userAddressDetails, setUserAddressDetails] = useState({
        address: "",
        landmark: "",
        city: "",
        phone: "",
        pincode: ""
    })

    const data = useSelector((state) => state.reduxStateData);
    const dispatch = useDispatch();


    // useEffect(() => {
    //     Geocoder.init(mapKey)
    //     const params = props.route.params
    //     setRegion({
    //         latitude: params.latitude,
    //         longitude: params.longitude,
    //         latitudeDelta: 0.003,
    //         longitudeDelta: 0.003,
    //     })
    //     setUserAddressDetails({
    //         address: params.address,
    //         landmark: params.landmark,
    //         city: params.city,
    //         phone: params.phone,
    //         pincode: params.pincode
    //     })
    //     setAreaAddress(params.area)
    // }, [])

    useEffect(()=>{
        Geocoder.init(mapKey)
        Geolocation.getCurrentPosition(
            (position) => {
              const region = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                latitudeDelta: 0.003,
                longitudeDelta: 0.003
              };

              setRegion(region)
              setLoading(false)
              //getAddressByCoordinate(region)
            },
            (error) => {
              alert(error);
              setLoading(false)
            },
            { enableHighAccuracy: false, timeout: 200000, maximumAge: 5000 },
          );
    },[])
    const  saveTokenToLocal = async () => {
        try {
          await  AsyncStorage.setItem("defaultSearchLocation", JSON.stringify({
                    latitude: region.latitude,
                    longitude: region.longitude,
                    address: areaAddress
        }));
        } catch (e) {
          console.log(e);
        }
      }


    const getAddressByCoordinate = (position) => {
        Geocoder.from(position.latitude, position.longitude)
            .then((json) => {
                let addressComponent = json.results[0].formatted_address;
                setAreaAddress(addressComponent)
                setRegionChangeProgress(false)
            })
            .catch((error) => console.warn(error));
    }

    const saveLocation = () => {
        saveTokenToLocal()
        dispatch({type:REQUEST_ADD_USER_ADDRESS, payload:{
            address: userAddressDetails.address ,
            area:areaAddress  ,
            city: userAddressDetails.city ,
            landmark: userAddressDetails.landmark ,
            latitude: region.latitude,
            longitude: region.longitude,
            phone:  userAddressDetails.phone,
            pincode:  userAddressDetails.pincode
        }})
        setLoader(true)
    }

    const updateLocation = () => {
        saveTokenToLocal()
        dispatch({type:REQUEST_ADD_USER_ADDRESS, id:address_id, payload:{
            address: userAddressDetails.address ,
            area:areaAddress  ,
            city: userAddressDetails.city ,
            landmark: userAddressDetails.landmark ,
            latitude: region.latitude,
            longitude: region.longitude,
            phone:  userAddressDetails.phone,
            pincode:  userAddressDetails.pincode,
            user_address_id: address_id
        }})
        setLoader(true)
    }

    onMapReady = () => {
        setMapReady({ isMapReady: true, marginTop:0 });
      }

      onRegionChange = region => {
        setRegion(region)
        setRegionChangeProgress(true)
        getAddressByCoordinate(region)
      }

      onLocationSelect = () => alert(areaAddress);
    
    // if (isLoader == true && data.isRequestPostLoader ==false ){
    //     props.navigation.navigate("AddressListScreen")
    // }

    if (loading) {
        return (
          <View style={styles.spinnerView}>
            <ActivityIndicator size="large" color="#0000ff" />
          </View>
        );
      } else {
    return (
        <View style={styles.container}>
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
              title="PICK THIS LOCATION"
              disabled={regionChangeProgress}
              onPress={onLocationSelect}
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
      left:0,
      right:0,
      bottom:100
    },
    spinnerView: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center"
    },
    btnContainer: {
      width: Dimensions.get("window").width - 20,
    }
  });
