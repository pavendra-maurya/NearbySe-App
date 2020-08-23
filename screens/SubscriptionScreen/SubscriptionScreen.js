import React, { useEffect } from "react";
import { StyleSheet, View, StatusBar } from "react-native";
import SubscriptionItemCard from "../../components/Subscription/SubscriptionItemCard";
import { ScrollView } from "react-native-gesture-handler";
import Spinner from 'react-native-loading-spinner-overlay';
import { useSelector, useDispatch } from 'react-redux'
import {
  REQUEST_FETCH_SCHEDULE,
  REQUEST_UPDATE_SCHEDULE,
  REQUEST_DELETE_SCHEDULE
} from '../../redux/actions/actions'

function SubscriptionScreen(props) {
  const data = useSelector(state => state.reduxStateData)
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch({ type: REQUEST_FETCH_SCHEDULE })
  }, []);

  const deleteApiCall = (id) => {
    dispatch({ type: REQUEST_DELETE_SCHEDULE, id: id })
  }

  const updateApiCall = (id, status) => {
    dispatch({ type: REQUEST_UPDATE_SCHEDULE, id: id, payload: { "active": status } })
  }

  if (data.isRequestLoader || data.isRequestPutLoader || data.isRequestDeleteLoader)
    return (
      <Spinner
        visible={data.isRequestLoader || data.isRequestPutLoader || data.isRequestDeleteLoader}
        textContent={'Loading...'}
        textStyle={styles.spinnerTextStyle}
      />
    )
  else
    return (
      <View style={styles.container}>
        {
          data.isRequestSuccess || data.isRequestPutSuccess || data.isRequestDeleteSuccess ?
            <ScrollView >
              {
                data.scheduleDetails.map(function (itemData, index) {
                  return <SubscriptionItemCard
                    key={index} style={styles.cardBody}
                    itemData={itemData}
                    updateApiCall={updateApiCall}
                    deleteApiCall={deleteApiCall}
                  />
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
  cardBody: {
    alignSelf: "stretch",
  },

});


export default SubscriptionScreen;