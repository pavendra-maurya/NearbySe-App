import React from "react";
import {View, Text} from "react-native";
import { TouchableOpacity, ScrollView } from "react-native-gesture-handler";
import { 
  titleStyle, 
  cardContainerStyle,
  cardBodyContentStyle,
  cardBodyStyle,
}  from '../../components/common/color'
import { useTheme } from '@react-navigation/native';

function OrderListScreen(props) {
  const { colors } = useTheme();
  return (
    <ScrollView>
      <View>
        <Text></Text>
      </View>
      <View style={[cardContainerStyle(colors)  , props.style]}>
        <View style={[cardBodyStyle(colors)]}>
          <View style={[cardBodyContentStyle(colors)]}>
            <TouchableOpacity onPress={() => props.navigation.navigate("NormalOrder")}>
            <Text style={[titleStyle(colors)]}></Text>
              <Text style={[titleStyle(colors),{fontSize: 20,alignSelf:"center"}]}>Normal Orders</Text>
              <Text style={[titleStyle(colors)]}></Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <View>
        <Text></Text>
      </View>
      <View style={[cardContainerStyle(colors)  , props.style]}>
        <View style={[cardBodyStyle(colors)]}>
          <View style={[cardBodyContentStyle(colors)]}>
            <TouchableOpacity onPress={() => props.navigation.navigate("SubscriptionOrder")}>
            <Text style={[titleStyle(colors)]}></Text>
              <Text style={[titleStyle(colors),{fontSize: 20,alignSelf:"center"}]}>Subscription Orders</Text>
              <Text style={[titleStyle(colors)]}></Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

export default OrderListScreen;
