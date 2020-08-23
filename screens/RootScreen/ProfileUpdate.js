import React, { useState } from "react";
import { useTheme } from "@react-navigation/native";
import { useSelector, useDispatch } from 'react-redux'
import AsyncStorage from "@react-native-community/async-storage";
import {
    StyleSheet,
    Text,
    View,
    TextInput
} from "react-native";

import {
    cardBodyStyle,
} from "../../components/common/color";
import PrimaryButton from "../../components/common/PrimaryButton";
import Spinner from 'react-native-loading-spinner-overlay';
import { REQUEST_UPDATE_PROFILE } from '../../redux/actions/actions'

const ProfileUpdate = (props) => {
    const { colors } = useTheme();
    const data = useSelector(state => state.reduxStateData)
    const [name, onChangeName] = React.useState(data.profileDetails.user_name);
    const [email, onChangeEmail] = React.useState(data.profileDetails.user_email);
    const [isLoader, setIsLoader] = React.useState(false);
    const dispatch = useDispatch();
    
    const updateProfileDetails = (props) => {
        if (name !== null) {
            setIsLoader(true)
            dispatch({
                type: REQUEST_UPDATE_PROFILE,
                payload: { user_name: name.trim(), user_email: email }
            })
        }
        else
            alert("Name can't be null ")
    }
    if (isLoader === true && data.isRequestPutLoader == false) {
        props.setNewUser(false)
        AsyncStorage.getItem('userDetails')
            .then(data => {
                userDetails = JSON.parse(data);
                console.log(userDetails)
                userDetails.newUser = false;
                console.log(userDetails)
                AsyncStorage.setItem('userDetails', JSON.stringify(userDetails));
            }).done();
        setIsLoader(false)
    }


    return (
        <View style={styles.centeredView}>
            <Spinner
                visible={data.isRequestPutLoader}
                textContent={'Loading...'}
                textStyle={styles.spinnerTextStyle}
            />
            <View style={styles.centeredView}>
                <View style={styles.bodyView}>
                    <View style={styles.textInputContainer}>
                        <TextInput
                            style={styles.modalText}
                            onChangeText={text => onChangeName(text)}
                            multiline={true}
                            value={name}
                            placeholder="Enter name"
                        />
                    </View>
                    <View style={styles.textInputContainer}>
                        <TextInput
                            style={styles.modalText}
                            onChangeText={text => onChangeEmail(text)}
                            value={email}
                            multiline={true}
                            placeholder="Enter email"
                        />
                    </View>
                    <View style={[cardBodyStyle(colors), { margin: 20 }]}>
                        <PrimaryButton name="Save" funCall={updateProfileDetails} />
                        <Text>       </Text>
                        <PrimaryButton name="Cancel" funCall={() => { }} />
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 22
    },
    bodyView: {
        margin: 20,
        backgroundColor: "white",
        borderRadius: 20,
        padding: 35,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5
    },
    spinnerTextStyle: {
        color: '#FFF',
    },
    modalText: {
        marginBottom: 15,
        height: 40,
        width: 200,
        textAlign: "center",
        borderColor: 'gray',
        borderWidth: 1,
        borderRadius: 10
    },
    textInputContainer: {
        borderBottomWidth: 1,
        borderColor: "#D9D5DC",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: "#fff",
        flexDirection: "row"
    },
});

export default ProfileUpdate;
