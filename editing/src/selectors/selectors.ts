import { createSelector } from 'reselect';
import type { RootState, Service } from '../types';

export const selectServices = (state: RootState) =>
  state.services.items;

export const selectSearchTerm = (state: RootState) =>
  state.filter.searchTerm;

export const selectFilteredServices = createSelector(
  [selectServices, selectSearchTerm],
  (services, searchTerm): Service[] => {
    if (!searchTerm.trim()) return services;

    const term = searchTerm.toLowerCase();

    return services.filter((service) =>
      service.name.toLowerCase().includes(term)
    );
  }
);

export const selectFilterStats = createSelector(
  [selectFilteredServices, selectServices],
  (filtered, all) => ({
    found: filtered.length,
    total: all.length,
  })
);