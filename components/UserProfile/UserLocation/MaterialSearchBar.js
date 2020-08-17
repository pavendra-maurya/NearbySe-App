import React, { Component } from "react";
import { StyleSheet, View, TouchableOpacity, TextInput } from "react-native";
import MaterialCommunityIconsIcon from "react-native-vector-icons/MaterialCommunityIcons";
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { mapKey } from '../../../app.json'
function MaterialSearchBar(props) {
  return (
    <View style={[styles.container]}>
      <GooglePlacesAutocomplete
        placeholder='Search Area'
        minLength={2}
        autoFocus={true}
        returnKeyType={'search'}
        listViewDisplayed={false}
        fetchDetails={true}
        onPress={(data, details = null) => {
          // setLatitude(details.geometry.location.lat)
          // setLongitude(details.geometry.location.lng)
          // setArea(data.description)
        }
        }

        query={{
          key: mapKey,
          language: 'en',
          components: 'country:in'
        }}

        nearbyPlacesAPI='GooglePlacesSearch'
        styles={{
          listView: { backgroundColor: "#fff" }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 4,
    shadowColor: "#111",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.2,
    elevation: 3,
    borderRadius: 2,
    position:"absolute",
    right:0,
    left:0,
    top:0
  },
});

export default MaterialSearchBar;
