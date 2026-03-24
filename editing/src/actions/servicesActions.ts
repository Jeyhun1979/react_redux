export const ADD_SERVICE = 'ADD_SERVICE';
export const UPDATE_SERVICE = 'UPDATE_SERVICE';
export const DELETE_SERVICE = 'DELETE_SERVICE';

export interface AddServiceAction {
  type: typeof ADD_SERVICE;
  payload: {
    name: string;
    price: number;
  };
}

export interface UpdateServiceAction {
  type: typeof UPDATE_SERVICE;
  payload: {
    id: string;
    name: string;
    price: number;
  };
}

export interface DeleteServiceAction {
  type: typeof DELETE_SERVICE;
  payload: {
    id: string;
  };
}

export type ServicesActionTypes =
  | AddServiceAction
  | UpdateServiceAction
  | DeleteServiceAction;

export const addService = (name: string, price: number): AddServiceAction => ({
  type: ADD_SERVICE,
  payload: { name, price },
});

export const updateService = (
  id: string,
  name: string,
  price: number
): UpdateServiceAction => ({
  type: UPDATE_SERVICE,
  payload: { id, name, price },
});

export const deleteService = (id: string): DeleteServiceAction => ({
  type: DELETE_SERVICE,
  payload: { id },
});