import React, { Component, useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  TextInput,
  Alert
} from "react-native";
import PrimaryButton from "../../components/common/PrimaryButton";
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { mapKey } from '../../app.json'
import AsyncStorage from "@react-native-community/async-storage";

function AddNewAddressScreen(props) {
  const [area, setArea] = useState("")
  const [address_id, setAddressId] = useState(0)
  const [latitude, setLatitude] = useState(0.0)
  const [longitude, setLongitude] = useState(0.0)
  const [address, setAddress] = useState("")
  const [landmark, setLandmark] = useState("")
  const [city, setCity] = useState("")
  const [phone, setPhone] = useState("")
  const [pincode, setPincode] = useState("")
  const [action, setAction] = useState("")
  const [isUpdateRequest, setIsUpdateRequest] = useState(false)


  useEffect(() => {
   
    const data = props.route.params.data
    setAction(data.action)
    if (data.action === "edit"){
        setIsUpdateRequest(true)
        setAddressId(data.address.user_address_id)
        setArea(data.address.area)
        setLatitude(data.address.latitude)
        setLongitude(data.address.longitude)
        setAddress(data.address.address)
        setLandmark(data.address.landmark)
        setCity(data.address.city)
        setPincode(data.address.pincode)
        setPhone(data.address.phone)
    }
    else {
        fetchCurrentLocation()
        setIsUpdateRequest(false)
    }

  }, [])

  const fetchCurrentLocation = async () => {
    let location = null;
    try {
     const position = await AsyncStorage.getItem('defaultSearchLocation');
      location = JSON.parse(position)
      setLatitude(location.latitude)
      setLongitude(location.longitude)
      setArea(location.address)
      setCity(location.city)
      setPincode(location.pincode)
    } catch (e) {
      console.log(e);
    }
  }

  const validateInput = () => {

    if (area.trim().length !== 0 && address.trim().length !== 0
      && landmark.trim().length !== 0 && city.trim().length !== 0
      && phone.trim().length !== 0 && pincode.trim().length !== 0) {
      props.navigation.navigate("UserLocationMap", {
        area: area,
        address_id:address_id,
        latitude: latitude,
        longitude: longitude,
        address: address,
        landmark: landmark,
        city: city,
        phone: phone,
        pincode: pincode,
        isUpdateRequest:isUpdateRequest,
        action:action
      })

    }
    else {

      Alert.alert(
        "",
        "All fileds are mandetory",
        [

          { text: "OK", onPress: () => {}, style: "destructive" }
        ],
        { cancelable: false }
      );
    }
  }

  return (
    <View style={[styles.container]}>

      <ScrollView style={{ top: 56, position: "absolute", left: 0, right: 0, bottom: 0 }}>
        <View style={styles.cardBody}>
          <View style={styles.bodyContent}>
            <View style={[styles.addressContainer]} key="1">
              <TextInput value={address} onChangeText={value => setAddress(value)} placeholder="Appartment No , Appartment Name" keyboardType={"default"} />
            </View>
            <View style={[styles.addressContainer]} key="4">
              <TextInput value={area} editable={false} style={{ color: "#000000" }} multiline={true} />
            </View>
            <View style={[styles.addressContainer]} key="2">
              <TextInput value={landmark} onChangeText={value => setLandmark(value)} placeholder="Landmark" keyboardType={"default"} />
            </View>
            <View style={[styles.addressContainer]} key="3">
              <TextInput  value={city} onChangeText={value => setCity(value)} placeholder="City" keyboardType={"default"} />
            </View>
            <View style={[styles.addressContainer]} key="5">
              <TextInput value={phone} onChangeText={value => setPhone(value)} placeholder="Mobile Number" keyboardType={"phone-pad"} />
            </View>
            <View style={[styles.addressContainer]} key="6">
              <TextInput value={pincode} onChangeText={value => setPincode(value)} placeholder="Pincode" keyboardType={"numeric"} />
            </View>

          </View>
          <View style={styles.primaryButton}>
            <PrimaryButton funCall={validateInput} name="Select on Map & Save" />
          </View>
        </View>
      </ScrollView>
      <GooglePlacesAutocomplete
        placeholder="Search New Area"
        minLength={2}
        autoFocus={false}
        returnKeyType={'search'}
        listViewDisplayed={false}
        fetchDetails={true}
        onPress={(data, details = null) => {
          const mapDetails = details.address_components.filter(obj => obj.types.indexOf("postal_code") >= 0 || obj.types.indexOf("locality") >= 0)
          setLatitude(details.geometry.location.lat)
          setLongitude(details.geometry.location.lng)
          if (mapDetails.length >= 2)
            if (mapDetails[0].types.indexOf("locality") >= 0) {
              setCity(mapDetails[0].long_name)
              setPincode(mapDetails[1].long_name)
            }
            else {
              setCity(mapDetails[1].long_name)
              setPincode(mapDetails[0].long_name)
            }
          setArea(data.description)
        }
        }
        query={{
          key: mapKey,
          language: 'en',
          components: 'country:in'
        }}
        nearbyPlacesAPI='GooglePlacesSearch'

        styles={{
          listView: { backgroundColor: "#fff" },
          textInputContainer: {
              backgroundColor: 'rgba(0,0,0,0)',
              marginTop: 3,
          },
          textInput: {
              height: 35,
              color: '#5d5d5d',
              fontSize: 16,
          },
          predefinedPlacesDescription: {
              color: '#1faadb',
          },
      }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 2,
    borderColor: "#CCC",
    flexWrap: "nowrap",
    shadowColor: "#000",
    shadowOffset: {
      width: -2,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 1.5,
    elevation: 3,
    overflow: "hidden",
  },
  cardBody: {
    flexDirection: "column",
    justifyContent: "space-between",
  },
  bodyContent: {
    padding: 10,
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#9A9A9A",
    margin: 10,
  },

  primaryButton: {
    marginTop: 10,
    alignSelf: "center",
    marginBottom: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
  },

  addressContainer: {
    borderBottomWidth: 1,
    borderColor: "#D9D5DC",
    backgroundColor: "#fff",
    flexDirection: "row"
  }

});

export default AddNewAddressScreen;
