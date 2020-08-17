const axios = require('axios');
//import { useNetInfo } from "@react-native-community/netinfo";
import { Alert } from 'react-native'


export const loginPostData = async (url, inputdata) => {
  try {
    const settings = {
      method: 'POST',
      body: JSON.stringify(inputdata),
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      }
    };
    const response = await fetch(url, settings);
    const data = await response.json();
    return data;
  } catch (e) {
    console.log(e.message);
    if ("Network request failed" === e.message)
      return {
        errorCode: 4,
        errorMsg: "newtworkFailure"
      }
    return {
      errorCode: 5,
      errorMsg: "Api error"
    }
  }
};

export const postData = async (url, payload, token) => {
  try {
    const settings = {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: token,
      }
    };

    const response = await fetch(url, settings);
    const data = await response.json();
    return data;

  } catch (e) {
    console.log(e.message);
    if ("Network request failed" === e.message)
      return {
        errorCode: 4,
        errorMsg: "newtworkFailure"
      }
    return {
      errorCode: 5,
      errorMsg: "Api error"
    }
  }
};

export const putData = async (url, inputdata, token) => {

  try {
    const settings = {
      method: 'PUT',
      body: JSON.stringify(inputdata),
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: token,
      }
    };
    const response = await fetch(url, settings);
    const data = await response.json();
    return data;
  } catch (e) {
    console.log(e.message)
    if ("Network request failed" === e.message)
      return {
        errorCode: 4,
        errorMsg: "newtworkFailure"
      }
    return {
      errorCode: 5,
      errorMsg: "Api error"
    }
  }
};

export const getData = async (url, token) => {
  try {
    const settings = {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: token,
      }
    };
    const response = await fetch(url, settings);
    const data = await response.json();
    return data;

  } catch (e) {
    console.log(e.message)
    if ("Network request failed" === e.message)
      return {
        errorCode: 4,
        errorMsg: "newtworkFailure"
      }
    return {
      errorCode: 5,
      errorMsg: "Api error"
    }
  }
};


export const deleteData = async (url, token) => {
  try {
    const settings = {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        Authorization: token,
      }
    };
    const response = await fetch(url, settings);
    const data = await response.json();
    return data;
  } catch (e) {
    console.log(e.message)
    if ("Network request failed" === e.message)
      return {
        errorCode: 4,
        errorMsg: "newtworkFailure"
      }
    return {
      errorCode: 5,
      errorMsg: "Api error"
    }
  }
};