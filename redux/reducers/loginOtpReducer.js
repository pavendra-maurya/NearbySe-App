import {
  REQUEST_LOGIN_OTP_START,
  RECEIVE_LOGIN_OTP_SUCCESS,
  RECEIVE_LOGIN_OTP_FAILED,
  RESET_LOGIN_OTP,
  REQUEST_VALIDATE_OTP_START,
  RECEIVE_VALIDATE_OTP_FAILED,
  RECEIVE_VALIDATE_OTP_SUCCESS,
  RESET_OTP_VALIDATION,
  RESET_ALL_LOGIN_FLOW,
  REQUEST_SET_TOKEN
 } from "../actions/actions";

const initialState = {
  isOtpRequestStarted:false,
  isOtpRequestFailed:false,
  isOtpRequestSuccess:false,
  loginErrorMsg:[],
  isOtpValidationStarted:false,
  isOtpValidationFailed:false,
  isOtpValidationSuccess:false,
  otpErrorMsg:[],
  token:"",
  newUser:false
}

const LoginReducer = (state = initialState, { type, data }) => {
 
    switch (type) {
      case REQUEST_LOGIN_OTP_START: 
        return {
              ...state,
              isOtpRequestStarted:true,
           };
   
      case RECEIVE_LOGIN_OTP_SUCCESS: 
        return {
              ...state,
              isOtpRequestStarted:false,
              isOtpRequestFailed:false,
              isOtpRequestSuccess:true,
              loginErrorMsg:[]
          };

      case RECEIVE_LOGIN_OTP_FAILED: 
        return {
              ...state,
              isOtpRequestStarted:false,
              isOtpRequestFailed:true,
              isOtpRequestSuccess:false,
              loginErrorMsg:data.errorMsg
            };

      case RESET_LOGIN_OTP: 
        return {
              ...state,
              isOtpRequestStarted:false,
              isOtpRequestFailed:false,
              isOtpRequestSuccess:false,
              loginErrorMsg:[]
          };

      case REQUEST_VALIDATE_OTP_START: 
        return {
              ...state,
              isOtpValidationStarted:true,
            };

      case RECEIVE_VALIDATE_OTP_FAILED: 
        return {
              ...state,
              isOtpValidationStarted:false,
              isOtpValidationFailed:true,
              isOtpValidationSuccess:false,
              otpErrorMsg:data.errorMsg,
              token:"",
            };

      case RECEIVE_VALIDATE_OTP_SUCCESS: 
        return {
              ...state,
              isOtpValidationStarted:false,
              isOtpValidationFailed:false,
              isOtpValidationSuccess:true,
              otpErrorMsg:[],
              token:data.token,
              newUser:data.newUser,
            };

      case RESET_OTP_VALIDATION: 
        return {
              ...state,
              isOtpValidationStarted:false,
              isOtpValidationFailed:false,
              isOtpValidationSuccess:false,
              otpErrorMsg:[],
              token:"",
            };
      case RESET_ALL_LOGIN_FLOW: 
        return {
              ...state,
              isOtpRequestStarted:false,
              isOtpRequestFailed:false,
              isOtpRequestSuccess:false,
              loginErrorMsg:[],
              isOtpValidationStarted:false,
              isOtpValidationFailed:false,
              isOtpValidationSuccess:false,
              otpErrorMsg:[],
              token:"",
            };

      case REQUEST_SET_TOKEN:{
        return{
          ...state,
          token:data
        };
      }

      default: 
        return state;
    }
  };
  
  export default LoginReducer;