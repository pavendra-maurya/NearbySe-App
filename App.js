import React from 'react';
import { Provider } from "react-redux";
import store from "./redux/store/store";
import StartScreen from "./screens/RootScreen/StartScreen"
import OfflineMessage from './components/common/OfflineMessage'

const App = () => {
  return (
    <Provider store={store}>
      <>
        <OfflineMessage />
        <StartScreen />
      </>
    </Provider>
  );
}


export default App;
