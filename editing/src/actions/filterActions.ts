export const SET_SEARCH_TERM = 'SET_SEARCH_TERM';
export const CLEAR_SEARCH = 'CLEAR_SEARCH';

export interface SetSearchTermAction {
  type: typeof SET_SEARCH_TERM;
  payload: {
    searchTerm: string;
  };
}

export interface ClearSearchAction {
  type: typeof CLEAR_SEARCH;
}

export type FilterActionTypes =
  | SetSearchTermAction
  | ClearSearchAction;

export const setSearchTerm = (
  searchTerm: string
): SetSearchTermAction => ({
  type: SET_SEARCH_TERM,
  payload: { searchTerm },
});

export const clearSearch = (): ClearSearchAction => ({
  type: CLEAR_SEARCH,
});