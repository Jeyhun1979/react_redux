import { nanoid } from 'nanoid';
import {
  ADD_SERVICE,
  UPDATE_SERVICE,
  DELETE_SERVICE,
  type ServicesActionTypes,
} from '../actions/servicesActions';
import type { ServicesState } from '../types';

const initialState: ServicesState = {
  items: [],
};

export const servicesReducer = (
  state = initialState,
  action: ServicesActionTypes
): ServicesState => {
  switch (action.type) {
    case ADD_SERVICE:
      return {
        ...state,
        items: [
          ...state.items,
          {
            id: nanoid(),
            name: action.payload.name,
            price: action.payload.price,
          },
        ],
      };

    case UPDATE_SERVICE:
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.payload.id
            ? {
                ...item,
                name: action.payload.name,
                price: action.payload.price,
              }
            : item
        ),
      };

    case DELETE_SERVICE:
      return {
        ...state,
        items: state.items.filter(
          (item) => item.id !== action.payload.id
        ),
      };

    default:
      return state;
  }
};