import {
    NETWORK_ERROR,
    RESET_NETWORK_ERROR,
    REQUEST_LOADER,
    REQUEST_FETCH_FAILED,
    POST_REQUEST_LOADER,
    POST_REQUEST_FAILED,
    PUT_REQUEST_LOADER,
    PUT_REQUEST_FAILED,
    DELETE_REQUEST_LOADER,
    REQUEST_DELETE_FAILED,
    REQUEST_ADD_CART_SUCCESS,
    REQUEST_UPDATE_CART_SUCCESS,
    REQUEST_FETCH_SHOP_SUCCESS,
    REQUEST_FETCH_ITEM_SUCCESS,
    REQUEST_FETCH_CART_SUCCESS,
    REQUEST_FETCH_SCHEDULE_SUCCESS,
    REQUEST_FETCH_ORDER_SUCCESS,
    REQUEST_FETCH_PROFILE_SUCCESS,
    REQUEST_ADD_USER_ADDRESS_SUCCESS,
    REQUEST_UPDATE_USER_ADDRESS_SUCCESS,
    REQUEST_UPDATE_SEARCH_LOACTION,
    REQUEST_ORDER_CHECKOUT_SUCCESS,
    REQUEST_UPDATE_ORDER_SUCCESS,
    REQUEST_UPDATE_SCHEDULE_SUCCESS,
    REQUEST_DELETE_SCHEDULE_SUCCESS,
    REQUEST_ADD_SCHEDULE_SUCCESS,
    REQUEST_DELETE_ADDRESS_SUCCESS,
    REQUEST_UPDATE_PROFILE_SUCCESS,
    REQUEST_UPDATE_DEVICE_TOKEN_SUCCESS,
    REQUEST_SUBSCRIPTION_ORDER_SUCCESS
} from "../actions/actions";

const initialState = {
    isRequestLoader: false,
    isRequestFailed: false,
    isRequestSuccess: false,
    isRequestPutLoader: false,
    isRequestPutFailed: false,
    isRequestPutSuccess: false,
    isRequestPostLoader: false,
    isRequestPostFailed: false,
    isRequestPostSuccess: false,
    isRequestDeleteLoader: false,
    isRequestDeleteFailed: false,
    isRequestDeleteSuccess: false,
    subscriptionOrder: [],
    networkFailure: false,
    subscriptionResDetails: {},
    deviceToken: {},
    errorMsg: "",
    errorCode: "",
    shopDetails: [],
    itemDetails: [],
    cartDetails: [],
    scheduleDetails: [],
    orderDetails: [],
    checkoutDetails: {},
    profileDetails: {},
    shopSearchAddress: "",
    searchLatitude: 0,
    searchLongitude: 0,
    searchRadious: 10000
}


const DataReducer = (state = initialState, { type, data }) => {

    switch (type) {

        case REQUEST_LOADER:
            return {
                ...state,
                isRequestLoader: true,
                networkFailure: false
            }

        case POST_REQUEST_LOADER:
            return {
                ...state,
                isRequestPostLoader: true,
                networkFailure: false
            }

        case DELETE_REQUEST_LOADER:
            return {
                ...state,
                isRequestDeleteLoader: true,
                networkFailure: false
            }
        case PUT_REQUEST_LOADER:
            return {
                ...state,
                isRequestPutLoader: true,
                networkFailure: false
            }
        case NETWORK_ERROR:
            return {
                ...state,
                isRequestLoader: false,
                isRequestPostLoader: false,
                isRequestPutLoader: false,
                networkFailure: true
            }

        case RESET_NETWORK_ERROR:
            return {
                ...state,
                networkFailure: false
            }

        case REQUEST_FETCH_FAILED:
            return {
                ...state,
                isRequestLoader: false,
                isRequestFailed: true,
                isRequestSuccess: false,
                errorMsg: data.errorMsg,
                errorCode: data.errorCode
            }

        case POST_REQUEST_FAILED:
            return {
                ...state,
                isRequestPostLoader: false,
                isRequestPostFailed: true,
                isRequestPostSuccess: false,
                errorMsg: data.errorMsg,
                errorCode: data.errorCode
            }

        case PUT_REQUEST_FAILED:
            return {
                ...state,
                isRequestPutLoader: false,
                isRequestPutFailed: true,
                isRequestPutSuccess: false,
                errorMsg: data.errorMsg,
                errorCode: data.errorCode
            }

        case REQUEST_DELETE_FAILED:
            return {
                ...state,
                isRequestDeleteLoader: false,
                isRequestDeleteFailed: true,
                isRequestDeleteSuccess: false,
                errorMsg: data.errorMsg,
                errorCode: data.errorCode
            }

        case REQUEST_FETCH_SHOP_SUCCESS:
            return {
                ...state,
                isRequestLoader: false,
                isRequestFailed: false,
                isRequestSuccess: true,
                errorMsg: "",
                errorCode: "",
                shopDetails: data,
            }

        case REQUEST_FETCH_ITEM_SUCCESS:
            return {
                ...state,
                isRequestLoader: false,
                isRequestFailed: false,
                isRequestSuccess: true,
                errorMsg: "",
                errorCode: "",
                itemDetails: data,
            }

        case REQUEST_FETCH_CART_SUCCESS:
            return {
                ...state,
                isRequestLoader: false,
                isRequestFailed: false,
                isRequestSuccess: true,
                errorMsg: "",
                errorCode: "",
                cartDetails: data,
            }


        case REQUEST_SUBSCRIPTION_ORDER_SUCCESS:
            return {
                ...state,
                isRequestLoader: false,
                isRequestFailed: false,
                isRequestSuccess: true,
                errorMsg: "",
                errorCode: "",
                subscriptionOrder: data,
            }


        case REQUEST_FETCH_SCHEDULE_SUCCESS:
            return {
                ...state,
                isRequestLoader: false,
                isRequestFailed: false,
                isRequestSuccess: true,
                errorMsg: "",
                errorCode: "",
                scheduleDetails: data,
            }



        case REQUEST_UPDATE_DEVICE_TOKEN_SUCCESS:
            return {
                ...state,
                isRequestPutLoader: false,
                isRequestPutFailed: false,
                isRequestPutSuccess: true,
                errorMsg: "",
                errorCode: "",
                deviceToken: data,
            }


        case REQUEST_UPDATE_SCHEDULE_SUCCESS:
            return {
                ...state,
                isRequestPutLoader: false,
                isRequestPutFailed: false,
                isRequestPutSuccess: true,
                errorMsg: "",
                errorCode: "",
                scheduleDetails: data,
            }


        case REQUEST_ADD_SCHEDULE_SUCCESS:
            return {
                ...state,
                isRequestPostLoader: false,
                isRequestPostFailed: false,
                isRequestPostSuccess: true,
                errorMsg: "",
                errorCode: "",
                scheduleDetails: data.result,
                subscriptionResDetails: {
                    checkout_status: data.checkout_status,
                    error_msg: data.error_msg,
                    error_code: data.error_code
                }
            }

        case REQUEST_DELETE_SCHEDULE_SUCCESS:
            return {
                ...state,
                isRequestDeleteLoader: false,
                isRequestDeleteFailed: false,
                isRequestDeleteSuccess: true,
                scheduleDetails: data,
            }

        case REQUEST_DELETE_ADDRESS_SUCCESS:
            return {
                ...state,
                isRequestDeleteLoader: false,
                isRequestDeleteFailed: false,
                isRequestDeleteSuccess: true,
                errorMsg: "",
                errorCode: "",
                profileDetails: data,
            }

        case REQUEST_FETCH_ORDER_SUCCESS:
            return {
                ...state,
                isRequestLoader: false,
                isRequestFailed: false,
                isRequestSuccess: true,
                errorMsg: "",
                errorCode: "",
                orderDetails: data,
            }

        case REQUEST_FETCH_PROFILE_SUCCESS:
            return {
                ...state,
                isRequestLoader: false,
                isRequestFailed: false,
                isRequestSuccess: true,
                errorMsg: "",
                errorCode: "",
                profileDetails: data,
            }

        case REQUEST_UPDATE_USER_ADDRESS_SUCCESS:
            return {
                ...state,
                isRequestPutLoader: false,
                isRequestPutFailed: false,
                isRequestPutSuccess: true,
                errorMsg: "",
                errorCode: "",
                profileDetails: data,
            }
        case REQUEST_UPDATE_PROFILE_SUCCESS:
            return {
                ...state,
                isRequestPutLoader: false,
                isRequestPutFailed: false,
                isRequestPutSuccess: true,
                errorMsg: "",
                errorCode: "",
                profileDetails: data,
            }


        case REQUEST_UPDATE_ORDER_SUCCESS:
            return {
                ...state,
                isRequestPutLoader: false,
                isRequestPutFailed: false,
                isRequestPutSuccess: true,
                errorMsg: "",
                errorCode: "",
                orderDetails: data,
            }

        case REQUEST_ADD_USER_ADDRESS_SUCCESS:
            return {
                ...state,
                isRequestPostLoader: false,
                isRequestPostFailed: false,
                isRequestPostSuccess: true,
                errorMsg: "",
                errorCode: "",
                profileDetails: data,
            }

        case REQUEST_ORDER_CHECKOUT_SUCCESS:

            return {
                ...state,
                isRequestPostLoader: false,
                isRequestPostFailed: false,
                isRequestPostSuccess: true,
                errorMsg: "",
                errorCode: "",
                checkoutDetails: data,
            }

        case REQUEST_ADD_CART_SUCCESS:
            return {
                ...state,
                isRequestPostLoader: false,
                isRequestPostFailed: false,
                isRequestPostSuccess: true,
                errorMsg: "",
                errorCode: "",
                cartDetails: data,
            }

        case REQUEST_UPDATE_CART_SUCCESS:
            return {
                ...state,
                isRequestPutLoader: false,
                isRequestPutFailed: false,
                isRequestPutSuccess: true,
                errorMsg: "",
                errorCode: "",
                cartDetails: data,
            }

        case REQUEST_UPDATE_SEARCH_LOACTION:
            return {
                ...state,
                shopSearchAddress: data.address,
                searchLatitude: data.latitude,
                searchLongitude: data.longitude
            }

        default:
            return state;

    }

}

export default DataReducer;