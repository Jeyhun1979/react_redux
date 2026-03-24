import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { setSearchTerm, clearSearch } from '../actions/filterActions';
import { debounce } from '../utils/debounce';

export const SearchFilter: React.FC = () => {
  const dispatch = useAppDispatch();
  const searchTerm = useAppSelector(state => state.filter.searchTerm);
  const inputRef = useRef<HTMLInputElement>(null);
  const [localTerm, setLocalTerm] = useState(searchTerm);

  const debouncedDispatch = useMemo(
    () =>
      debounce((term: string) => {
        dispatch(setSearchTerm(term));
      }, 300),
    [dispatch]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalTerm(value);
    debouncedDispatch(value);
  };

  const handleClear = () => {
    setLocalTerm('');
    dispatch(clearSearch());
    inputRef.current?.focus();
  };

  useEffect(() => {
    setLocalTerm(searchTerm);
  }, [searchTerm]);

  return (
    <div style={{ marginBottom: 10 }}>
      <input
        ref={inputRef}
        type="text"
        value={localTerm}
        onChange={handleChange}
        placeholder="Поиск услуг..."
        style={{ padding: 6, width: 200 }}
      />
      {localTerm && (
        <button onClick={handleClear} style={{ marginLeft: 5 }}>
          ✕
        </button>
      )}
    </div>
  );
};