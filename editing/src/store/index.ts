import { legacy_createStore as createStore } from 'redux';
import { rootReducer } from './rootReducer';

const loadState = () => {
  try {
    const data = localStorage.getItem('app_state');
    if (!data) return undefined;
    return JSON.parse(data);
  } catch {
    return undefined;
  }
};

const saveState = (state: ReturnType<typeof rootReducer>) => {
  try {
    localStorage.setItem('app_state', JSON.stringify(state));
  } catch(e) {
    console.warn(e);
  }
};

export const store = createStore(rootReducer, loadState());

store.subscribe(() => {
  saveState(store.getState());
});

export type AppDispatch = typeof store.dispatch;

export type RootState = ReturnType<typeof rootReducer>;