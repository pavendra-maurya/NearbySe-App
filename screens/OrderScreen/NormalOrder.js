import React, { Component, useEffect } from "react";
import { StyleSheet, View, StatusBar, ScrollView } from "react-native";
import OrderDetails from "../../components/Order/OrderDetails";
import Spinner from 'react-native-loading-spinner-overlay';
import { useSelector, useDispatch } from 'react-redux'
import { REQUEST_FETCH_ORDER } from '../../redux/actions/actions'

function NormalOrder(props) {
  const data = useSelector(state => state.reduxStateData)
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch({ type: REQUEST_FETCH_ORDER })
  }, []);

  if (data.isRequestLoader)
    return (<Spinner
      visible={data.isRequestLoader}
      textContent={'Loading...'}
      textStyle={styles.spinnerTextStyle}
    />)
  else
    return (
      <View style={styles.container}>
        {
          data.isRequestSuccess ?
            <ScrollView >
              {
                data.orderDetails.map(function (order, index) {
                  return <OrderDetails key={index} style={styles.orderDetails} orderData={order} {...props} />
                })
              }
            </ScrollView>
            : null
        }
      </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  orderDetails: {
    alignSelf: "stretch",
  },
  spinnerTextStyle: {
    color: '#FFF',
  },
});
export default NormalOrder;
