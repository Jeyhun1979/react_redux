import { combineReducers } from 'redux';
import { servicesReducer } from '../reducers/servicesReducer';
import { formReducer } from '../reducers/formReducer';
import { filterReducer } from '../reducers/filterReducer';

export const rootReducer = combineReducers({
  services: servicesReducer,
  form: formReducer,
  filter: filterReducer,
});

export type RootReducerType = ReturnType<typeof rootReducer>;