import { call, put,  takeLatest } from "redux-saga/effects";
import { 
  REQUEST_LOGIN_OTP, 
  REQUEST_LOGIN_OTP_START,
  RECEIVE_LOGIN_OTP_SUCCESS,
  RECEIVE_LOGIN_OTP_FAILED,
  REQUEST_VALIDATE_OTP,
  REQUEST_VALIDATE_OTP_START,
  RECEIVE_VALIDATE_OTP_FAILED,
  RECEIVE_VALIDATE_OTP_SUCCESS,
  
} from "../actions/actions";
import {domainName as hostname} from '../../app.json';
import { loginPostData } from "../api/api";

 function* generateOtp(action) {
  let payload = {"user_login_id":action.mobileNumber}
  const url= hostname + "/api/v1/login"
  try {
    yield put({ type: REQUEST_LOGIN_OTP_START});
    const data = yield call(loginPostData,url,payload);
    if (data.message){
      yield put({ type: RECEIVE_LOGIN_OTP_SUCCESS, data});
    }
    else{
      console.log(data)
      yield put({ type: RECEIVE_LOGIN_OTP_FAILED, data})
    }
  } catch (e) {
    console.log(e);
  }
}


function* validateOtp(action) {
  let payload={ "user_login_id":action.mobileNumber, "otp":action.otp}
  const url= hostname + '/api/v1/user/otp/validate'
  try {
    yield put({ type: REQUEST_VALIDATE_OTP_START});
    const data = yield call(loginPostData,url,payload);
    if (data.token){
      yield put({ type: RECEIVE_VALIDATE_OTP_SUCCESS, data});
    }
    else{
      console.log(data)
      yield put({ type: RECEIVE_VALIDATE_OTP_FAILED, data})
    }
  } catch (e) {
    console.log(e);
  }
}

export  function* watchOtpGenerate() {
  yield takeLatest(REQUEST_LOGIN_OTP, generateOtp);
}

export  function* watchOtpValidate() {
  yield takeLatest(REQUEST_VALIDATE_OTP, validateOtp);
}