import { combineReducers } from "redux";

import loginOtpReducer from "./loginOtpReducer";
import reduxStateData from "./dataReducer";

export default combineReducers({
  loginOtpReducer,
  reduxStateData
});