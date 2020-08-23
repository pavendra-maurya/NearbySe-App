import React, { useState } from "react";
import { useTheme } from "@react-navigation/native";
import { useSelector, useDispatch } from 'react-redux'
import {
  Alert,
  Modal,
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

const App = (props) => {
  const { colors } = useTheme();
  const data = useSelector(state => state.reduxStateData)
  const [name, onChangeName] = React.useState(data.profileDetails.user_name);
  const [email, onChangeEmail] = React.useState(data.profileDetails.user_email);
  const [isLoader, setIsLoader] = React.useState(false);
  const dispatch = useDispatch();
  const updateProfileDetails = () => {
    dispatch({
      type:REQUEST_UPDATE_PROFILE,
      payload:{user_name:name.trim(),user_email:email.trim()}
    })
    setTimeout(function(){ props.setModalVisible(false) }, 1500);
  }


  return (

    <View style={styles.centeredView}>
      <Spinner
        visible={data.isRequestPutLoader}
        textContent={'Loading...'}
        textStyle={styles.spinnerTextStyle}
      />
      <Modal
        animationType="slide"
        transparent={true}
        visible={props.modalVisible}
        onRequestClose={() => {
          Alert.alert(
            "Modal has been closed.",
            "",
            [
              { text: "OK", onPress: () => props.setModalVisible(false), style: "destructive" }
            ],
            { cancelable: true }
          )
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>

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
              <PrimaryButton name="Cancel" funCall={() => props.setModalVisible(false)} />
            </View>
          </View>
        </View>
      </Modal>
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
  modalView: {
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

export default App;
