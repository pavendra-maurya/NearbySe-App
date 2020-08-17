import React from 'react';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import {mapKey}  from '../../app.json'
class MapInput extends React.Component {

    render() {
        return (

            <GooglePlacesAutocomplete
                placeholder='Search'
                minLength={2} 
                autoFocus={true}
                returnKeyType={'search'} 
                listViewDisplayed={false}   
                fetchDetails={true}
                onPress={(data, details = null) => { 
                    this.props.notifyChange(details.geometry.location);
                }
                }

                query={{
                    key: mapKey,
                    language: 'en',
                    components: 'country:in'
                }}

                nearbyPlacesAPI='GooglePlacesSearch'
                styles={{
                    listView: {backgroundColor:"#fff"}
                }}
            />
        );
    }
}
export default MapInput;