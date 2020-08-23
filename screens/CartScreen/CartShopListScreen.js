import React, { useEffect } from "react";
import { StyleSheet, View, StatusBar, ScrollView, TouchableOpacity } from "react-native";
import UserCartShopCard from "../../components/UserCart/UserCartShopCard";
import Spinner from 'react-native-loading-spinner-overlay';
import { useSelector, useDispatch } from 'react-redux'
import { REQUEST_FETCH_CART } from '../../redux/actions/actions'

function CartShopListScreen(props) {
  const data = useSelector(state => state.reduxStateData)
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: REQUEST_FETCH_CART })
  }, [data.checkoutDetails.order_id]);

  if (data.isRequestLoader)
    return (
      <Spinner
        visible={data.isRequestLoader}
        textContent={'Loading...'}
        textStyle={styles.spinnerTextStyle}
      />
    )
  else
    return (
      <View style={styles.container}>
        {
          data.isRequestSuccess ?
            <ScrollView >
              {
                data.cartDetails.map(function (itemData, index) {
                  return <TouchableOpacity key={index}
                    onPress={() => {
                      props.navigation.navigate("CartItemsScreen", {
                        cart_shop_id: itemData.cart_shop_id
                      })
                    }}
                  >
                    <UserCartShopCard style={styles.userCartShopCard} {...props} data={itemData} />
                  </TouchableOpacity>
                })
              }
            </ScrollView>
            : null
        }
      </View>
    );
}


export default CartShopListScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  userCartShopCard: {
    alignSelf: "stretch"
  }
});
