import React, { Component } from "react";
import { StyleSheet, View, StatusBar, Text } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import NameInputTextBox from "../../components/ReferFriend/NameInputTextBox";
import PhoneInputTextBox from "../../components/ReferFriend/PhoneInputTextBox";
import ReferButton from "../../components/ReferFriend/ReferButton";
import { ScrollView } from "react-native-gesture-handler";
import { useTheme } from '@react-navigation/native';


function ReferFriend(props) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
     
      <ScrollView>
        <View style={styles.rect}>
          <View style={styles.rect2}>
            <Icon name="account-heart" style={styles.icon}></Icon>
            <Text style={styles.loremIpsum}>
              Refer to friend 
            </Text>
          </View>
          <View style={styles.rect3}>
            <NameInputTextBox
              style={styles.NameInputTextBox}
            ></NameInputTextBox>
            <PhoneInputTextBox
              style={styles.PhoneInputTextBox}
            ></PhoneInputTextBox>
          </View>
        </View>
      </ScrollView>
      <ReferButton
        caption="Refer Shop"
        style={{backgroundColor:colors.header, height:50}}
      ></ReferButton>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },

  rect: {
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "rgba(139,195,72,1)",
    backgroundColor: "#FFF",
    justifyContent: "flex-start",
    height: 351,
    marginLeft: 10,
    marginRight: 10,
    marginTop:20,
    marginBottom:10
  },
  rect2: {
    borderWidth: 1,
    borderColor: "rgba(154,154,154,1)",
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
    height: 150,
    justifyContent: "center",
    alignItems: "center"
  },
  icon: {
    color: "rgba(253,183,20,1)",
    fontSize: 80,
    alignSelf: "center"
  },
  rect3: {
    borderWidth: 1,
    borderColor: "rgba(154,154,154,1)",
    borderBottomRightRadius: 50,
    borderBottomLeftRadius: 50,
    height: 200
  },
  NameInputTextBox: {
    height: 43,
    alignSelf: "stretch",
    marginTop: 30
  },
  PhoneInputTextBox: {
    height: 43,
    alignSelf: "stretch",
    marginTop: 10
  },

});


export default ReferFriend;
