import { call, put, takeLatest, select } from "redux-saga/effects";
import {
  NETWORK_ERROR,
  REQUEST_LOADER,
  REQUEST_FETCH_FAILED,
  REQUEST_FETCH_SHOP,
  REQUEST_FETCH_SHOP_SUCCESS,
  REQUEST_FETCH_ITEM,
  REQUEST_FETCH_ITEM_SUCCESS,
  REQUEST_FETCH_CART,
  REQUEST_FETCH_CART_SUCCESS,
  REQUEST_FETCH_SCHEDULE,
  REQUEST_FETCH_SCHEDULE_SUCCESS,
  REQUEST_UPDATE_SCHEDULE,
  REQUEST_UPDATE_SCHEDULE_SUCCESS,
  REQUEST_DELETE_SCHEDULE,
  REQUEST_DELETE_SCHEDULE_SUCCESS,
  REQUEST_ADD_SCHEDULE,
  REQUEST_ADD_SCHEDULE_SUCCESS,
  REQUEST_DELETE_FAILED,
  DELETE_REQUEST_LOADER,
  REQUEST_FETCH_PROFILE,
  REQUEST_FETCH_PROFILE_SUCCESS,
  POST_REQUEST_LOADER,
  POST_REQUEST_FAILED,
  PUT_REQUEST_LOADER,
  PUT_REQUEST_FAILED,
  REQUEST_ADD_CART,
  REQUEST_ADD_CART_SUCCESS,
  REQUEST_UPDATE_CART,
  REQUEST_UPDATE_CART_SUCCESS,
  REQUEST_ADD_USER_ADDRESS_SUCCESS,
  REQUEST_ADD_USER_ADDRESS,
  REQUEST_UPDATE_USER_ADDRESS_SUCCESS,
  REQUEST_UPDATE_USER_ADDRESS,
  REQUEST_ORDER_CHECKOUT,
  REQUEST_ORDER_CHECKOUT_SUCCESS,
  REQUEST_UPDATE_ORDER,
  REQUEST_UPDATE_ORDER_SUCCESS,
  REQUEST_FETCH_ORDER,
  REQUEST_FETCH_ORDER_SUCCESS,
  REQUEST_DELETE_ADDRESS_SUCCESS,
  REQUEST_DELETE_ADDRESS,
  REQUEST_UPDATE_PROFILE,
  REQUEST_UPDATE_PROFILE_SUCCESS,
  REQUEST_UPDATE_DEVICE_TOKEN,
  REQUEST_UPDATE_DEVICE_TOKEN_SUCCESS,
  REQUEST_SUBSCRIPTION_ORDER_SUCCESS,
  REQUEST_SUBSCRIPTION_ORDER

} from "../actions/actions";

import { domainName as hostname } from '../../app.json';
import { postData, getData, putData, deleteData} from "../api/api";
import {
  cartUrl,
  searchShopUrl,
  shopUrl,
  profileUrl,
  userAddAddressUrl,
  orderCheckout,
  fetchOrderUrl,
  updateOrderStatusUrl,
  subscriptionUrl,
  userDeviceTokenUrl,
  subscriptionOrderUrl
} from '../apiUrl/index'

export const getToken = state => state.loginOtpReducer.token;

function* Get(url, loaderAction, failedAction, successAction) {
  const token = yield select(getToken);
  try {
    yield put({ type: loaderAction });
    const data = yield call(getData, url, "token " + token);
    if (data.errorCode === 4) {
      yield put({ type: NETWORK_ERROR })
    }
    else if (data.errorCode || data.error) {
      yield put({ type: failedAction, data })
    }
    else {
      yield put({ type: successAction, data });
    }
  } catch (e) {
    console.log(e);
  }
}

function* Post(url, payload, loaderAction, failedAction, successAction) {

  const token = yield select(getToken);
  try {
    yield put({ type: loaderAction });
    const data = yield call(postData, url, payload, "token " + token);
    if (data.errorCode === 4) {
      yield put({ type: NETWORK_ERROR })
    }
    else if (data.errorCode || data.error) {
      yield put({ type: failedAction, data })
    }
    else {

      yield put({ type: successAction, data });
    }
  } catch (e) {
    console.log(e);
  }
}

function* Put(url, payload, loaderAction, failedAction, successAction) {
  const token = yield select(getToken);
  try {
    yield put({ type: loaderAction });
    const data = yield call(putData, url, payload, "token " + token);
    if (data.errorCode === 4) {
      yield put({ type: NETWORK_ERROR })
    }
    else if (data.errorCode || data.error) {
      yield put({ type: failedAction, data })
    }
    else {
      yield put({ type: successAction, data });
    }
  } catch (e) {
    console.log(e);
  }
}

function* Delete(url, loaderAction, failedAction, successAction) {
  const token = yield select(getToken);
  try {
    yield put({ type: loaderAction });
    const data = yield call(deleteData, url, "token " + token);
    if (data.errorCode === 4) {
      yield put({ type: NETWORK_ERROR })
    }
    else if (data.errorCode || data.error) {
      yield put({ type: failedAction, data })
    }
    else {
      yield put({ type: successAction, data });
    }
  } catch (e) {
    console.log(e);
  }
}

function* getAllShops(action) {
  yield call(Post, hostname + searchShopUrl, action.payload, REQUEST_LOADER, REQUEST_FETCH_FAILED, REQUEST_FETCH_SHOP_SUCCESS)
}

export function* watchGetAllShopRequest() {
  yield takeLatest(REQUEST_FETCH_SHOP, getAllShops);
}

function* getShopItems(action) {
  yield call(Get, hostname + shopUrl + "/" + action.id, REQUEST_LOADER, REQUEST_FETCH_FAILED, REQUEST_FETCH_ITEM_SUCCESS)
}

export function* watchGetShopItemsRequest() {
  yield takeLatest(REQUEST_FETCH_ITEM, getShopItems);
}

function* getUserCartItems(action) {
  yield call(Get, hostname + cartUrl, REQUEST_LOADER, REQUEST_FETCH_FAILED, REQUEST_FETCH_CART_SUCCESS)
}

export function* watchGetUserCartRequest() {
  yield takeLatest(REQUEST_FETCH_CART, getUserCartItems);
}

function* getUserCartAddItems(action) {
  yield call(Post, hostname + cartUrl, action.payload, POST_REQUEST_LOADER, POST_REQUEST_FAILED, REQUEST_ADD_CART_SUCCESS)
}

export function* watchGetUserCartAddRequest() {
  yield takeLatest(REQUEST_ADD_CART, getUserCartAddItems);
}

function* getUserCartUpdateItems(action) {
  yield call(Put, hostname + shopUrl + "/" + action.id, action.payload, PUT_REQUEST_LOADER, PUT_REQUEST_FAILED, REQUEST_UPDATE_CART_SUCCESS)
}

export function* watchGetUserCartUpdateRequest() {
  yield takeLatest(REQUEST_UPDATE_CART, getUserCartUpdateItems);
}

function* getUserProfile(action) {
  yield call(Get, hostname + profileUrl, REQUEST_LOADER, REQUEST_FETCH_FAILED, REQUEST_FETCH_PROFILE_SUCCESS)
}

export function* watchGetUserProfileRequest() {
  yield takeLatest(REQUEST_FETCH_PROFILE, getUserProfile);
}


function* getUserAddressAdd(action) {
  yield call(Post, hostname + userAddAddressUrl, action.payload, POST_REQUEST_LOADER, POST_REQUEST_FAILED, REQUEST_ADD_USER_ADDRESS_SUCCESS)
}

export function* watchGetUserAddressAdd() {
  yield takeLatest(REQUEST_ADD_USER_ADDRESS, getUserAddressAdd);
}

function* getUserAddressUpdate(action) {
  yield call(Put, hostname + userAddAddressUrl + "/" + action.id, action.payload, PUT_REQUEST_LOADER, PUT_REQUEST_FAILED, REQUEST_UPDATE_USER_ADDRESS_SUCCESS)
}

export function* watchGetUserAddressUpdate() {
  yield takeLatest(REQUEST_UPDATE_USER_ADDRESS, getUserAddressUpdate);
}

function* getCheckout(action) {
  yield call(Post, hostname + orderCheckout, action.payload, POST_REQUEST_LOADER, POST_REQUEST_FAILED, REQUEST_ORDER_CHECKOUT_SUCCESS)
}

export function* watchGetCheckout() {
  yield takeLatest(REQUEST_ORDER_CHECKOUT, getCheckout);
}

function* getUpdateOrder(action) {
  const updateURL = hostname + updateOrderStatusUrl + "/" + action.id + "/" + action.status
  yield call(Put, updateURL, action.payload, PUT_REQUEST_LOADER, PUT_REQUEST_FAILED, REQUEST_UPDATE_ORDER_SUCCESS)
}

export function* watchGetUpdateOrder() {
  yield takeLatest(REQUEST_UPDATE_ORDER, getUpdateOrder);
}

function* getUserOrders(action) {
  yield call(Get, hostname + fetchOrderUrl, REQUEST_LOADER, REQUEST_FETCH_FAILED, REQUEST_FETCH_ORDER_SUCCESS)
}

export function* watchGetUserOrders() {
  yield takeLatest(REQUEST_FETCH_ORDER, getUserOrders);
}

function* getSubScription(action) {
  yield call(Get, hostname + subscriptionUrl+"/user", REQUEST_LOADER, REQUEST_FETCH_FAILED, REQUEST_FETCH_SCHEDULE_SUCCESS)
}

export function* watchGetSubscription() {
  yield takeLatest(REQUEST_FETCH_SCHEDULE, getSubScription);
}

function* deleteSubScription(action) {
  yield call(Delete, hostname + subscriptionUrl+"/"+action.id, DELETE_REQUEST_LOADER, REQUEST_DELETE_FAILED, REQUEST_DELETE_SCHEDULE_SUCCESS)
}

export function* watchDeleteSubScription() {
  yield takeLatest(REQUEST_DELETE_SCHEDULE, deleteSubScription);
}

function* updateSubScription(action) {
  const updateURL = hostname + subscriptionUrl + "/" + action.id 
  yield call(Put, updateURL,action.payload, PUT_REQUEST_LOADER, PUT_REQUEST_FAILED, REQUEST_UPDATE_SCHEDULE_SUCCESS)
}

export function* watchUpdateSubScription() {
  yield takeLatest(REQUEST_UPDATE_SCHEDULE, updateSubScription);
}

function* addSubScription(action) {
  const updateURL = hostname + subscriptionUrl
  yield call(Post, updateURL, action.payload, POST_REQUEST_LOADER, POST_REQUEST_FAILED, REQUEST_ADD_SCHEDULE_SUCCESS)
}

export function* watchAddSubScription() {
  yield takeLatest(REQUEST_ADD_SCHEDULE, addSubScription);
}


function* deleteAddress(action) {
  yield call(Delete, hostname + userAddAddressUrl+"/"+action.id, DELETE_REQUEST_LOADER, REQUEST_DELETE_FAILED, REQUEST_DELETE_ADDRESS_SUCCESS)
}

export function* watchDeleteAddress() {
  yield takeLatest(REQUEST_DELETE_ADDRESS, deleteAddress);
}

function* updateUserProfile(action) {
  yield call(Put, hostname + profileUrl, action.payload, PUT_REQUEST_LOADER, PUT_REQUEST_FAILED, REQUEST_UPDATE_PROFILE_SUCCESS)
}

export function* watchUpdateUserProfile() {
  yield takeLatest(REQUEST_UPDATE_PROFILE, updateUserProfile);
}


function* updateDeviceToken(action) {
  yield call(Put, hostname + userDeviceTokenUrl, action.payload, PUT_REQUEST_LOADER, PUT_REQUEST_FAILED, REQUEST_UPDATE_DEVICE_TOKEN_SUCCESS)
}

export function* watchUpdateDeviceToken() {
  yield takeLatest(REQUEST_UPDATE_DEVICE_TOKEN, updateDeviceToken);
}

function* getSubScriptionOrder(action) {
  yield call(Get, hostname + subscriptionOrderUrl, REQUEST_LOADER, REQUEST_FETCH_FAILED, REQUEST_SUBSCRIPTION_ORDER_SUCCESS)
}

export function* watchGetSubscriptionOrder() {
  yield takeLatest(REQUEST_SUBSCRIPTION_ORDER, getSubScriptionOrder);
}