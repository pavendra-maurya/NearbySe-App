const Timeout = require('await-timeout')
import {apiTimeout} from '../../app.json'

export const loginPostData = async (url, inputdata) => {
  const settings = {
    method: 'POST',
    body: JSON.stringify(inputdata),
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    }
  };
  const outputData= await processingFetchRequest(url, settings)
  console.log("Request is completed "+url)
  return outputData
};

export const postData = async (url, payload, token) => {
  const settings = {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: token,
    }
  };
  const outputData= await processingFetchRequest(url, settings)
  console.log("Request is completed "+url)
  return outputData
};

export const putData = async (url, inputdata, token) => {
  const settings = {
    method: 'PUT',
    body: JSON.stringify(inputdata),
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: token,
    }
  };
  const outputData=await processingFetchRequest(url, settings)
  console.log("Request is completed "+url)
  return outputData
};

export const getData = async (url, token) => {
  const settings = {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: token,
    }
  };
  const outputData=await processingFetchRequest(url, settings)
  console.log("Request is completed "+url)
  return outputData
  
};

export const deleteData = async (url, token) => {
  const settings = {
    method: 'DELETE',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Authorization: token,
    }
  };
  const outputData=await processingFetchRequest(url, settings)
  console.log("Request is completed "+url)
  return outputData
};

const processingFetchRequest = async (url, settings) => {
  console.log("Start api calling for "+url)
  const timer = new Timeout();
  try {
    const response = await Promise.race([fetch(url, settings), timer.set(apiTimeout, 'Timeout!')]);
    const data = await response.json();
    return data;
  } catch (e) {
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
  finally {
    timer.clear();
  }
}