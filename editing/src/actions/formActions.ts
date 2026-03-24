import type { Service } from '../types';

export const SET_FORM_FIELD = 'SET_FORM_FIELD';
export const START_EDITING = 'START_EDITING';
export const CANCEL_EDITING = 'CANCEL_EDITING';
export const CLEAR_FORM = 'CLEAR_FORM';
export const SET_VALIDATION_ERROR = 'SET_VALIDATION_ERROR';
export const CLEAR_ERRORS = 'CLEAR_ERRORS';

export interface SetFormFieldAction {
  type: typeof SET_FORM_FIELD;
  payload: {
    field: 'name' | 'price';
    value: string;
  };
}

export interface StartEditingAction {
  type: typeof START_EDITING;
  payload: {
    service: Service;
  };
}

export interface CancelEditingAction {
  type: typeof CANCEL_EDITING;
}

export interface ClearFormAction {
  type: typeof CLEAR_FORM;
}

export interface SetValidationErrorAction {
  type: typeof SET_VALIDATION_ERROR;
  payload: {
    field: 'name' | 'price';
    error: string;
  };
}

export interface ClearErrorsAction {
  type: typeof CLEAR_ERRORS;
}

export type FormActionTypes =
  | SetFormFieldAction
  | StartEditingAction
  | CancelEditingAction
  | ClearFormAction
  | SetValidationErrorAction
  | ClearErrorsAction;

export const setFormField = (
  field: 'name' | 'price',
  value: string
): SetFormFieldAction => ({
  type: SET_FORM_FIELD,
  payload: { field, value },
});

export const startEditing = (service: Service): StartEditingAction => ({
  type: START_EDITING,
  payload: { service },
});

export const cancelEditing = (): CancelEditingAction => ({
  type: CANCEL_EDITING,
});

export const clearForm = (): ClearFormAction => ({
  type: CLEAR_FORM,
});

export const setValidationError = (
  field: 'name' | 'price',
  error: string
): SetValidationErrorAction => ({
  type: SET_VALIDATION_ERROR,
  payload: { field, error },
});

export const clearErrors = (): ClearErrorsAction => ({
  type: CLEAR_ERRORS,
});