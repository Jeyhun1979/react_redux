import React from 'react';
import { useAppSelector } from '../hooks/redux';
import { selectFilterStats } from '../selectors/selectors';

export const FilterStats: React.FC = () => {
  const { found, total } = useAppSelector(selectFilterStats);

  return <p>Найдено: {found} из {total} услуг</p>;
};