import {
  SET_FORM_FIELD,
  START_EDITING,
  CANCEL_EDITING,
  CLEAR_FORM,
  SET_VALIDATION_ERROR,
  CLEAR_ERRORS,
  type FormActionTypes,
} from '../actions/formActions';
import type { FormState } from '../types';

const initialState: FormState = {
  name: '',
  price: '',
  editingId: null,
  errors: {},
};

export const formReducer = (
  state = initialState,
  action: FormActionTypes
): FormState => {
  switch (action.type) {
    case SET_FORM_FIELD:
      return {
        ...state,
        [action.payload.field]: action.payload.value,
      };

    case START_EDITING:
      return {
        ...state,
        name: action.payload.service.name,
        price: String(action.payload.service.price),
        editingId: action.payload.service.id,
        errors: {},
      };

    case CANCEL_EDITING:
    case CLEAR_FORM:
      return {
        ...initialState,
      };

    case SET_VALIDATION_ERROR:
      return {
        ...state,
        errors: {
          ...state.errors,
          [action.payload.field]: action.payload.error,
        },
      };

    case CLEAR_ERRORS:
      return {
        ...state,
        errors: {},
      };

    default:
      return state;
  }
};