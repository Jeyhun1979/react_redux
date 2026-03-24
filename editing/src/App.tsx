import React from 'react';
import { ServiceForm } from './components/ServiceForm';
import { ServiceList } from './components/ServiceList';
import { SearchFilter } from './components/SearchFilter';
import { FilterStats } from './components/FilterStats';
import { TotalServices } from './components/TotalServices';

export const App: React.FC = () => {
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Управление услугами</h1>
      <TotalServices />
      <SearchFilter />
      <FilterStats />
      <ServiceForm />
      <ServiceList />
    </div>
  );
};