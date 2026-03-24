import {
  SET_SEARCH_TERM,
  CLEAR_SEARCH,
  type FilterActionTypes,
} from '../actions/filterActions';
import type { FilterState } from '../types';

const initialState: FilterState = {
  searchTerm: '',
};

export const filterReducer = (
  state = initialState,
  action: FilterActionTypes
): FilterState => {
  switch (action.type) {
    case SET_SEARCH_TERM:
      return {
        ...state,
        searchTerm: action.payload.searchTerm,
      };

    case CLEAR_SEARCH:
      return {
        ...state,
        searchTerm: '',
      };

    default:
      return state;
  }
};