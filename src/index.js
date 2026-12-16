import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import Root from './App';
import * as serviceWorker from './serviceWorker';
import { createStore } from 'redux';
import allreducers from './reducers';
import { Provider } from 'react-redux';

const mystore = createStore(allreducers);

ReactDOM.render(
  <Provider store={mystore}>
    <Root />
  </Provider>,
  document.getElementById('root')
);

serviceWorker.unregister();
