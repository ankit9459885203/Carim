import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import store from './Admin/redux/store';
import { Provider } from 'react-redux';


// entry point to react app ,  similar to main() in java
// index.js → App.jsx → Components → API calls → Backend

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
      <Provider store={store}>
    <App />
  </Provider>
  </React.StrictMode>
);


reportWebVitals();
