import { fork } from 'redux-saga/effects';
import {watchOtpGenerate,watchOtpValidate} from './loginOtpSaga';
import {
  watchGetAllShopRequest,
  watchGetShopItemsRequest,
  watchGetUserCartRequest,
  watchGetUserCartUpdateRequest,
  watchGetUserCartAddRequest,
  watchGetUserProfileRequest,
  watchGetUserAddressAdd,
  watchGetUserAddressUpdate,
  watchGetCheckout,
  watchGetUpdateOrder,
  watchGetUserOrders,
  watchAddSubScription,
  watchDeleteSubScription,
  watchGetSubscription,
  watchUpdateSubScription,
  watchDeleteAddress,
  watchUpdateUserProfile,
  watchUpdateDeviceToken,
  watchGetSubscriptionOrder
} from './dataSaga';

export default function* rootSaga() {
  yield fork(watchOtpGenerate);
  yield fork(watchOtpValidate);
  yield fork(watchGetAllShopRequest);
  yield fork(watchGetShopItemsRequest);
  yield fork(watchGetUserCartRequest);
  yield fork(watchGetUserCartUpdateRequest);
  yield fork(watchGetUserCartAddRequest);
  yield fork(watchGetUserProfileRequest);
  yield fork(watchGetUserAddressAdd);
  yield fork(watchGetUserAddressUpdate);
  yield fork(watchGetCheckout);
  yield fork(watchGetUpdateOrder);
  yield fork(watchGetUserOrders);
  yield fork(watchAddSubScription);
  yield fork(watchDeleteSubScription);
  yield fork(watchGetSubscription);
  yield fork(watchUpdateSubScription);
  yield fork(watchDeleteAddress);
  yield fork(watchUpdateUserProfile);
  yield fork(watchUpdateDeviceToken);
  yield fork(watchGetSubscriptionOrder);
}