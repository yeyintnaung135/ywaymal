import { combineReducers } from 'redux';
import VotesReducer from './reducer-votes';

const allreducers = combineReducers({
  VotesReducer,
});

export default allreducers;
