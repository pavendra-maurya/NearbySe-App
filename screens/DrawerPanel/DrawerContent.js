import React from "react";
import { View, StyleSheet, ImageBackground ,Share } from "react-native";
import {
  useTheme,
  Avatar,
  Title,
  Drawer,
  Text,
  TouchableRipple,
  Switch,
} from "react-native-paper";
import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";

import Schedule from "react-native-vector-icons/MaterialIcons";
import FriendIcon from "react-native-vector-icons/FontAwesome5";
import { AuthContext } from "../../components/context";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
export function DrawerContent(props) {
  const paperTheme = useTheme();
  const { signOut, toggleTheme } = React.useContext(AuthContext);
  const onShareRefer = async () => {
    try {
      const result = await Share.share({
        message:"The neighbourhood shops provide free delivery with quick turnaround times based on existing relationship between the customers in the neighbourhood. \n Download it from the link. https://play.google.com/store/apps/details?id=com.nearbyse",
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error) {
      alert(error.message);
    }
  }
  return (
    <View style={{ flex: 1 }}>
      <DrawerContentScrollView {...props}>
        <View style={styles.drawerContent}>
          <View style={styles.userInfoSection}>
            <View style={{ flexDirection: "row", marginTop: 15 }}>
              <Avatar.Image 
                style={{backgroundColor:paperTheme.colors.header}}

                source={require('../../assets/images/default-profile.png')}
              />
              <View style={{ marginLeft: 15, flexDirection: "column" }}>
                {/* <Title style={styles.title}>Pavendra</Title> */}
              </View>
            </View>
          </View>
          <Drawer.Section style={styles.drawerSection}>
            <DrawerItem
              icon={({ color, size }) => (
                <Icon name="home-outline" color={color} size={size} />
              )}
              label="Home"
              onPress={() => props.navigation.navigate("Home")}
            />

            <DrawerItem
              icon={({ color, size }) => (
                <Icon name="account-outline" color={color} size={size} />
              )}
              label="Account"
              onPress={() => {
                props.navigation.navigate("Profile");
              }}
            />

            <DrawerItem
              icon={({ color, size }) => (
                <Icon name="reorder-horizontal" color={color} size={size} />
              )}
              label="Orders"
              onPress={() => {
                props.navigation.navigate("Order");
              }}
            />

            <DrawerItem
              icon={({ color, size }) => (
                <Schedule name="schedule" color={color} size={size} />
              )}
              label="Subscriptions"
              onPress={() => {
                props.navigation.navigate("Schedule");
              }}
            />

            <DrawerItem
              icon={({ color, size }) => (
                <Icon name="account-check-outline" color={color} size={size} />
              )}
              label="Support"
              onPress={() => {
                props.navigation.navigate("SupportScreen");
              }}
            />
            <DrawerItem
              icon={({ color, size }) => (
                <FriendIcon name="user-friends" color={color} size={size} />
              )}
              label="Refer"
              onPress={onShareRefer}
            />
          </Drawer.Section>

          {/* <Drawer.Section title="Preferences">
                        <TouchableRipple onPress={() => { toggleTheme() }}>
                            <View style={styles.preference}>
                                <Text>Dark Theme</Text>
                                <View pointerEvents="none">
                                    <Switch value={paperTheme.dark} />
                                </View>
                            </View>
                        </TouchableRipple>
                    </Drawer.Section> */}
        </View>
      </DrawerContentScrollView>
      <Drawer.Section style={styles.bottomDrawerSection}>
        <DrawerItem
          icon={({ color, size }) => (
            <Icon name="exit-to-app" color={color} size={size} />
          )}
          label="Sign Out"
          onPress={() => {
            signOut();
          }}
        />
      </Drawer.Section>
    </View>
  );
}

const styles = StyleSheet.create({
  drawerContent: {
    flex: 1,
  },
  userInfoSection: {
    paddingLeft: 20,
  },
  title: {
    fontSize: 16,
    marginTop: 3,
    fontWeight: "bold",
  },
  caption: {
    fontSize: 14,
    lineHeight: 14,
  },
  row: {
    marginTop: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  section: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 15,
  },
  paragraph: {
    fontWeight: "bold",
    marginRight: 3,
  },
  drawerSection: {
    marginTop: 15,
  },
  bottomDrawerSection: {
    marginBottom: 15,
    borderTopColor: "#f4f4f4",
    borderTopWidth: 1,
  },
  preference: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
});
