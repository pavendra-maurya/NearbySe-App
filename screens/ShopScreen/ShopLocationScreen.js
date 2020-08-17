import React from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import Geolocation from "@react-native-community/geolocation";
import Geocoder from "react-native-geocoding";
import { mapKey } from "../../app.json";
import { TouchableOpacity, ScrollView } from "react-native-gesture-handler";
import Icon from "react-native-vector-icons/MaterialIcons";

class ShopLocationScreen extends React.Component {
  state = {
    region: {
      latitude: 12.0,
      longitude: 23.333,
      latitudeDelta: 0.003,
      longitudeDelta: 0.003,
    },
    address: "",
  };

  componentDidMount() {
    Geocoder.init(mapKey);
  }

  static getDerivedStateFromProps(props, state) {
  
    if(props.route.params){
      if (props.route.params.position.latitude !== state.region.latitude) {
        return {
          region: {
            latitude: props.route.params.position.latitude,
            longitude: props.route.params.position.longitude,
            latitudeDelta: props.route.params.position.latitudeDelta,
            longitudeDelta: props.route.params.position.longitudeDelta,
          },
          address: props.route.params.address,
        };
      }
    }
    return null;
  }
  
  getLocation = () => {
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        (position) => resolve(position.coords),
        (err) => reject(err)
      );
    });
  };

  getCurrentState = () => {
    this.getLocation().then((position) => {
      this.setState(
        () => {
          return {
            region: {
              latitude: position.latitude,
              longitude: position.longitude,
              latitudeDelta: 0.003,
              longitudeDelta: 0.003,
            },
          };
        },
        () => {
          this.getAddressByCoordinate(this.state.region);
        }
      );
    });
  };

  getAddressByCoordinate = (position) => {
    Geocoder.from(position.latitude, position.longitude)
      .then((json) => {
        let addressComponent = json.results[0].formatted_address;
        this.setState(
          () => {
            return {
              address: addressComponent,
            };
          },
          () => {
            this.props.navigation.navigate("SelectOnMap", {
              position: this.state.region,
              address: this.state.address,
            });
          }
        );
      })
      .catch((error) => console.warn(error));
  };

  render() {
    return (
      <View style={styles.container}>
        <View>
          <TouchableOpacity
            style={styles.chooseLocation}
            onPress={() => {
              this.getCurrentState();
            }}
          >
            <Text style={styles.currentLocatonText}>
              Locate Me
              <Icon name="my-location" size={20} style={{}} />
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.address}>
          <Text style={styles.addressText}>{this.state.address}</Text>
        </View>
      </View>
    );
  }
}

export default ShopLocationScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  chooseLocation: {
    borderColor: "green",
    height: 60,
    borderRadius: 10,
    borderWidth: 1,
    margin: 20,
  },
  currentLocatonText: {
    fontSize: 20,
    alignSelf: "center",
    padding: 10,
  },
  address: {
    borderColor: "green",
    height: 100,
    borderRadius: 10,
    borderWidth: 1,
    margin: 20,
  },
  addressText: {
    fontSize: 16,
    alignSelf: "center",
    padding: 20,
  },
});
