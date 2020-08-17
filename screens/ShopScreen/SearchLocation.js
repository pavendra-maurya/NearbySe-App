import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import { mapKey } from '../../app.json'
import { connect } from 'react-redux';
class SearchLocation extends React.Component {
    state = {
        region: {
            latitude: 0,
            longitude: 0,
            latitudeDelta: 0.003,
            longitudeDelta: 0.003
        },
        address: "",
        city: "",
        pincode: "",
    };

    goToMapPage = () => {
        this.props.navigation.navigate("SelectOnMap", {
            position: this.state.region,
            address: this.state.address,
            city: this.state.city,
            pincode: this.state.pincode
        })
    }
    render() {
        return (
            <View style={{ flex: 1, backgroundColor: "#fff" }} >
                <View style={{ position: "absolute", top: 150, right: 0, left: 0 }}>
                    <View style={styles.deatilSection}>
                        <Text style={{ fontSize: 16, fontWeight: "bold", fontFamily: "roboto", marginBottom: 10 }}>Current Selected Location</Text>
                        <Text style={{ fontSize: 10, color: "#999" }}>LOCATION</Text>
                        <Text numberOfLines={4} style={{ fontSize: 12, paddingVertical: 10, borderBottomColor: "silver", borderBottomWidth: 0.5 }}>
                            {this.props.shopSearchAddress}</Text>
                    </View>
                </View>
                <GooglePlacesAutocomplete
                    placeholder='Search new address'
                    autoFocus={false}
                    returnKeyType={'search'}
                    listViewDisplayed={false}
                    fetchDetails={true}
                    onPress={
                        (data, details = null) => {
                            let city = ""
                            let pincode = ""
                            let latitude = 0
                            let longitude = 0
                            let area = ""
                            const mapDetails = details.address_components.filter(obj => obj.types.indexOf("postal_code") >= 0 || obj.types.indexOf("locality") >= 0)
                            latitude = details.geometry.location.lat
                            longitude = details.geometry.location.lng
                            if (mapDetails.length >= 2)
                                if (mapDetails[0].types.indexOf("locality") >= 0) {
                                    city = mapDetails[0].long_name
                                    pincode = mapDetails[1].long_name
                                }
                                else {
                                    city = mapDetails[1].long_name
                                    pincode = mapDetails[0].long_name
                                }
                            area = data.description

                            this.setState(() => {
                                return {
                                    region: {
                                        latitude: latitude,
                                        longitude: longitude,
                                        latitudeDelta: 0.003,
                                        longitudeDelta: 0.003
                                    },
                                    address: area,
                                    city: city,
                                    pincode: pincode
                                }
                            },
                                () => { this.goToMapPage() }
                            )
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
}

const mapStateToProps = function (state) {
    return {
        shopSearchAddress: state.reduxStateData.shopSearchAddress
    }
}

export default connect(
    mapStateToProps,
)(SearchLocation)

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff"
    },
    deatilSection: {
        flex: 1,
        backgroundColor: "#fff",
        padding: 10,
        display: "flex",
        justifyContent: "flex-start",

    },
});
