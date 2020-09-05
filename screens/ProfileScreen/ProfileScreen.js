import React, { useEffect, useState } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import PrimaryButton from "../../components/common/PrimaryButton";
import { ScrollView } from "react-native-gesture-handler";
import { useTheme } from "@react-navigation/native";
import Spinner from 'react-native-loading-spinner-overlay';
import { useSelector, useDispatch } from 'react-redux'
import { REQUEST_FETCH_PROFILE } from '../../redux/actions/actions'
import Icon from "react-native-vector-icons/MaterialIcons";
import UpdateUserProfile from './UpdateUserProfile'

import {
  titleStyle,
  imageStyle,
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle,
} from "../../components/common/color";

function ProfileScreen(props) {
  const { colors } = useTheme();
  useEffect(() => {
    dispatch({ type: REQUEST_FETCH_PROFILE })
  }, []);
  const [modalVisible, setModalVisible] = useState(false);
  const data = useSelector(state => state.reduxStateData)
  const dispatch = useDispatch();
  const profileDetails = data.profileDetails
  let imagesUrl = require("../../assets/images/default-profile.png")
  let name = "Customer Name"
  let email = "Customer Email"
  if (profileDetails.user_image !== undefined && profileDetails.user_image !== null) {
    imagesUrl = { uri: profileDetails.user_image }
  }
  if (profileDetails.user_name !== undefined && profileDetails.user_name !== null) {
    name = profileDetails.user_name
  }
  if (profileDetails.user_email !== undefined && profileDetails.user_email !== null) {
    email = profileDetails.user_email
  }


  if (data.isRequestLoader)
    return <View
      style={[
        cardContainerStyle(colors),
        props.style,
        { borderWidth: 0, elevation: 0 },
      ]}
    >
      <Spinner
        visible={data.isRequestLoader}
        textContent={'Loading...'}
        textStyle={styles.spinnerTextStyle}
      />
    </View>
  else
    return (
      <View
        style={[
          cardContainerStyle(colors),
          props.style,
          { borderWidth: 0, elevation: 0 },
        ]}
      >
        {
          !data.isRequestLoader ?
            <ScrollView>
              <View style={[cardBodyStyle(colors), { margin: 10 }]}>
                <View>
                  <TouchableOpacity onPress={() => { setModalVisible(true) }} >
                    <Icon name="edit" size={25} style={{ margin: 20 }} />
                  </TouchableOpacity>
                  <UpdateUserProfile modalVisible={modalVisible} setModalVisible={setModalVisible} />
                </View>
                <View
                  style={[
                    cardBodyContentStyle(colors),
                    { alignSelf: "center" },
                  ]}
                >

                  <Text style={titleStyle(colors)}>{name}</Text>
                  <Text style={titleStyle(colors)}>Mo- {profileDetails.user_phone}</Text>
                  <Text style={titleStyle(colors)}>{email}</Text>
                </View>

                <View>
                  <Image
                    source={imagesUrl}
                    style={imageStyle(colors)}
                  />
                </View>
              </View>

              <View style={styles.button}>
                <PrimaryButton
                  name="Manage Your Address"
                  screenCall="AddressListScreen"
                  {...props}
                />
              </View>

            </ScrollView>
            : null

        }

      </View>
    );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    marginTop: 15,
    marginBottom: 15,
  },
  spinnerTextStyle: {
    color: '#FFF',
  },
});

export default ProfileScreen;
