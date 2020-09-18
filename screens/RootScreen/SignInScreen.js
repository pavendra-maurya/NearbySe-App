import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Platform,
  StyleSheet,
  StatusBar,
  Alert,
  BackHandler,
  Linking,
  Dimensions, Button
} from "react-native";
import CheckBox from '@react-native-community/checkbox';
import * as Animatable from "react-native-animatable";
import LinearGradient from "react-native-linear-gradient";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import { useTheme } from "react-native-paper";
import { AuthContext } from "../../components/context";
import OTPTextView from "react-native-otp-textinput";
import { RESET_ALL_LOGIN_FLOW } from "../../redux/actions/actions";
import Spinner from 'react-native-loading-spinner-overlay';
import {
  requestLoginOtp,
  RESET_LOGIN_OTP,
  requestValidateOtp,
  RESET_OTP_VALIDATION,
} from "../../redux/actions/actions";
import { useSelector, useDispatch } from "react-redux";
import { privacyPolicyUrl } from '../../app.json'

const SignInScreen = ({ navigation }) => {
  // Get Redux state and dispatch
  const [isSelected, setSelection] = useState(false);
  const windowHeight = Dimensions.get('window').height;
  const stateData = useSelector((state) => state).loginOtpReducer;
  const dispatch = useDispatch();

  const [data, setData] = React.useState({
    mobileNo: "",
    otp: "",
    isValidMobile: false,
  });

  const { colors } = useTheme();
  const { signIn } = React.useContext(AuthContext);

  const textInputChange = (val) => {
    setData({
      ...data,
      mobileNo: val,
      isValidMobile: true,
    });
  };

  const handleValidUser = (val) => {
    if (val.trim().length == 10) {
      setData({
        ...data,
        isValidMobile: true,
      });
    } else {
      setData({
        ...data,
        isValidMobile: false,
      });
    }
  };

  const otpInputChange = (val) => {
    setData({
      ...data,
      otp: val,
    });
  };

  const sendOtpHandle = (mobileNo) => {
    if (mobileNo.trim().length != 10) {
      Alert.alert("Wrong Input!", "Mobile number must be 10 digit", [
        { text: "Ok" },
      ]);
      return;
    }
    // call to api for otp generation
    dispatch(requestLoginOtp(mobileNo));
  };
  const resetLoginReduxState = () => {
    dispatch({ type: RESET_LOGIN_OTP });
  };
  const resetOtpValidationReduxState = () => {
    dispatch({ type: RESET_OTP_VALIDATION });
  };
  const validateOtpHandle = (mobileNo, otpvalue) => {
    if (otpvalue.trim().length != 6) {
      Alert.alert("Wrong Input!", "enter 6 digit otp", [{ text: "Ok" }]);
      return;
    }
    //Api call for otp Validation
    dispatch(requestValidateOtp(mobileNo, otpvalue));
  };
  const backAction = () => {
    dispatch({ type: RESET_ALL_LOGIN_FLOW }); navigation.goBack();
    return true;
  };

  useEffect(() => {
    if (stateData.isOtpValidationSuccess) {
      signIn(data.mobileNo, stateData.token, stateData.newUser);
    }
    BackHandler.addEventListener("hardwareBackPress", backAction);

    return () =>
      BackHandler.removeEventListener("hardwareBackPress", backAction);
  }, [stateData.isOtpValidationSuccess]);

  console.log(isSelected)
  return (
    <View style={[styles.container, { backgroundColor: colors.header }]}>
      <StatusBar backgroundColor={colors.header} barStyle="light-content" />
      <Spinner
        visible={stateData.isOtpRequestStarted || stateData.isOtpValidationStarted}
        textContent={'Loading...'}
        textStyle={styles.spinnerTextStyle}
      />
      <View style={styles.header}>
        <Text style={styles.text_header}> Just a step away</Text>
      </View>
      <Animatable.View
        animation="fadeInUpBig"
        style={[styles.footer, { backgroundColor: colors.background }]}
      >
        {
          stateData.isOtpRequestSuccess ? (
            <View>
              <Text style={[styles.text_footer, { color: colors.text }]}>
                Enter OTP
            </Text>
              <View style={styles.action}>
                <OTPTextView
                  handleTextChange={(val) => {
                    otpInputChange(val);
                  }}
                  tintColor="#000"
                  inputCount={6}
                />
              </View>
            </View>
          ) : (
              <View>
                <Text style={[styles.text_footer, { color: colors.text }]}>
                  Mobile No.
            </Text>
                <View style={styles.action}>
                  <FontAwesome name="mobile-phone" color={colors.text} size={20} />
                  <TextInput
                    placeholder="Enter mobile number"
                    keyboardType="numeric"
                    style={[
                      styles.textInput,
                      { color: colors.text },
                      { paddingLeft: 40 },
                    ]}
                    onChangeText={(val) => textInputChange(val)}
                    onEndEditing={(e) => handleValidUser(e.nativeEvent.text)}
                    maxLength={10}
                  />
                </View>
                {
                  data.isValidMobile ? null : (
                    <Animatable.View animation="fadeInLeft" duration={500}>
                      <Text style={styles.errorMsg}>
                        Mobile number must be 10 characters long
                </Text>
                    </Animatable.View>
                  )}
              </View>
            )}
        {
          stateData.isOtpRequestSuccess ? (
            <View style={styles.button}>
              <TouchableOpacity
                style={styles.signIn}
                onPress={() => {
                  validateOtpHandle(data.mobileNo, data.otp);
                }}
              >
                <LinearGradient
                  colors={[colors.header, colors.header]}
                  style={styles.signIn}
                >
                  <Text style={[styles.textSign, { color: "#fff" }]}>
                    Verify OTP
                </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          ) : (
              <View style={styles.button}>
                  <View style={{ marginTop: 1, flexDirection: "row", alignItems: "center" }}>
                  <CheckBox
                    value={isSelected}
                    onValueChange={setSelection}
                  />
                  <TouchableOpacity onPress={() => { Linking.openURL(privacyPolicyUrl) }}>
                    <Text style={{ fontSize: 14, textDecorationLine: "underline", marginLeft: 40 }}>Privcy & Policy</Text>
                  </TouchableOpacity>
                </View>
                <View style={{marginTop:30}}>
                {
                  isSelected ?
                    <TouchableOpacity
                    style={styles.signIn}
                      onPress={() => {
                        sendOtpHandle(data.mobileNo);
                      }}
                    >
                      <LinearGradient
                        colors={[colors.header, colors.header]}
                        style={styles.signIn}
                      >
                        <Text style={[styles.textSign, { color: "#fff" }]}>Sign In </Text>
                      </LinearGradient>
                    </TouchableOpacity>
                    :
                    <LinearGradient
                        colors={[colors.header, colors.header]}
                        style={[styles.signIn,{opacity:0.6}]}
                     >
                    <Text style={[styles.textSign, { color: "#fff" }]}>Select privacy & Policy </Text>
                  </LinearGradient>

                    
                                 }
                </View>
              </View>
            )
        }

        {
          stateData.isOtpRequestFailed
            ? Alert.alert("Retry", typeof (stateData.loginErrorMsg) === "string" ? stateData.loginErrorMsg : stateData.loginErrorMsg[0], [
              { text: "Ok", onPress: () => resetLoginReduxState() },
            ])
            : null
        }

        {
          stateData.isOtpValidationFailed
            ? Alert.alert("Retry", typeof (stateData.otpErrorMsg) === "string" ? stateData.otpErrorMsg : stateData.otpErrorMsg[0], [
              { text: "Ok", onPress: () => resetOtpValidationReduxState() },
            ])
            : null
        }
      </Animatable.View>
    </View>
  );
};

export default SignInScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flex: 1,
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingBottom: 50,
  },
  footer: {
    flex: 3,
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  text_header: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 30,
  },
  text_footer: {
    color: "#05375a",
    fontSize: 30,
  },
  action: {
    flexDirection: "row",
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f2f2f2",
    paddingBottom: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  spinnerTextStyle: {
    color: '#FFF',
  },
  actionError: {
    flexDirection: "row",
    marginTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#FF0000",
    paddingBottom: 5,
  },
  textInput: {
    flex: 1,
    marginTop: Platform.OS === "ios" ? 0 : 0,
    paddingLeft: 20,
    color: "#05375a",
    fontSize: 20,
  },
  errorMsg: {
    color: "#FF0000",
    fontSize: 14,
  },
  button: {
    marginTop: 30,
  },
  signIn: {
    width: "100%",
    height: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  textSign: {
    fontSize: 18,
    fontWeight: "bold",
  },
  textInputContainer: {
    marginBottom: 5,
  },
  roundedTextInput: {
    borderRadius: 5,
    borderWidth: 4,
  },
});
