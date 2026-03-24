import React from 'react';
import { useAppSelector } from '../hooks/redux';

export const TotalServices: React.FC = () => {
  const total = useAppSelector(state => state.services.items.length);
  return <p>Всего услуг: {total}</p>;
};