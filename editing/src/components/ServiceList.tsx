import React from 'react';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { startEditing, clearForm } from '../actions/formActions';
import { deleteService } from '../actions/servicesActions';
import { selectFilteredServices } from '../selectors/selectors';

export const ServiceList: React.FC = () => {
  const dispatch = useAppDispatch();
  const services = useAppSelector(selectFilteredServices);
  const editingId = useAppSelector(state => state.form.editingId);
  const searchTerm = useAppSelector(state => state.filter.searchTerm.toLowerCase());

  const handleEdit = (serviceId: string) => {
    const service = services.find(s => s.id === serviceId);
    if (service) {
      dispatch(startEditing(service));
    }
  };

  const handleDelete = (serviceId: string) => {
    dispatch(deleteService(serviceId));
    if (serviceId === editingId) {
      dispatch(clearForm());
    }
  };

  const highlightText = (text: string, highlight: string) => {
    if (!highlight) return text;
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <>
        {parts.map((part, i) =>
          part.toLowerCase() === highlight.toLowerCase() ? (
            <mark key={i} style={{ backgroundColor: 'yellow' }}>
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </>
    );
  };

  if (services.length === 0) return <p>Услуги не найдены</p>;

  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {services.map(service => (
        <li
          key={service.id}
          style={{
            padding: 8,
            borderBottom: '1px solid #ccc',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span>
            {highlightText(service.name, searchTerm)} — {service.price} ₽
          </span>
          <span>
            <button onClick={() => handleEdit(service.id)} style={{ marginRight: 8 }}>
              Редактировать
            </button>
            <button onClick={() => handleDelete(service.id)}>✕</button>
          </span>
        </li>
      ))}
    </ul>
  );
};