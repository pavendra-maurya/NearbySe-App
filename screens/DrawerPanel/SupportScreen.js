import React, { Component } from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity, TextInput,Linking ,Button} from "react-native";
import PrimaryButton from "../../components/common/PrimaryButton";
import { ScrollView } from "react-native-gesture-handler";

function ContactUs(props) {
  return (

    <View style={[styles.container, props.style]}>
      <ScrollView>
        <View style={[styles.feedbackcard]}>
          <View style={{ height: 200,alignContent:"center", alignItems:"center", padding: 10}}>
            <Text style={{ marginTop:60, fontSize:16}}>
              Please send feedback
              </Text>
              <View style={{ marginTop:20}}>
              <Button style={{ marginTop:20, borderRadius:10,fontSize:18}} onPress={() => Linking.openURL('mailto:nearbyse@gmail.com') } title="nearbyse@gmail.com" />
      </View>
            {/* <TextInput
              style={{
                height: 200,
                borderColor: 'gray',
                borderWidth: 0,
                textAlignVertical: 'top',
                padding: 10
              }}
              multiline={true}
              placeholder="Enter your feedback here , we would love to hear from you"
            >
            </TextInput> */}
          </View>
        </View>
        {/* <View style={{alignSelf:"center",marginTop:20,marginBottom:20}}>
            <PrimaryButton
              name="Send Feedback"
              style={styles.button}
            ></PrimaryButton>
          </View> */}
        </ScrollView>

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
    backgroundColor: "#FFF",
    shadowColor: "#000",
    shadowOffset: {
      width: -2,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 1.5,
    elevation: 3,
    overflow: "hidden"
  },

  feedbackcard: {
    marginLeft: 10,
    marginTop: 30,
    marginRight: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "rgba(126,211,33,1)",
    borderRadius: 10,
    alignSelf: "center",
    alignSelf: "stretch",
    justifyContent: "space-between",


  },
  bodyContent: {
    padding: 16,
    paddingTop: 24,

  },

  button: {

    alignSelf: "center",
    margin: 10
  },

  titleStyle: {
    fontSize: 16,
    color: "#000",
    paddingBottom: 5,
    fontWeight: "bold",
    textAlign: 'center'

  }


});

export default ContactUs;
