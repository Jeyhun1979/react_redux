import React from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import {
  setFormField,
  clearForm,
  cancelEditing,
  setValidationError,
} from "../actions/formActions";
import { addService, updateService } from "../actions/servicesActions";
import { validateForm } from "../utils/validate";
import type { RootState } from "../store";

export const ServiceForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const { name, price, editingId, errors } = useAppSelector(
    (state: RootState) => state.form,
  );

  const handleChange =
    (field: "name" | "price") => (e: React.ChangeEvent<HTMLInputElement>) => {
      dispatch(setFormField(field, e.target.value));
    };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateForm(name, price);
    if (Object.keys(validation).length) {
      Object.entries(validation).forEach(([field, error]) => {
        dispatch(setValidationError(field as "name" | "price", error));
      });
      return;
    }

    if (editingId) {
      dispatch(updateService(editingId, name, Number(price)));
    } else {
      dispatch(addService(name, Number(price)));
    }

    dispatch(clearForm());
  };

  const handleCancel = () => {
    dispatch(cancelEditing());
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        padding: "15px",
        backgroundColor: "#f0f0f0",
        borderRadius: "8px",
        margin: "0 auto 20px",
        maxWidth: 430,
        width: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h3>{editingId ? `Редактирование: ${name}` : `Добавление`}</h3>
      <div style={{ width: "100%", maxWidth: 360, marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Название услуги"
          value={name}
          onChange={handleChange("name")}
          style={{ width: "100%", padding: "8px" }}
        />
        {errors.name && <div style={{ color: "red" }}>{errors.name}</div>}
      </div>
      <div style={{ width: "100%", maxWidth: 360, marginBottom: "10px" }}>
        <input
          type="number"
          placeholder="Цена"
          value={price}
          onChange={handleChange("price")}
          style={{ width: "100%", padding: "8px" }}
        />
        {errors.price && <div style={{ color: "red" }}>{errors.price}</div>}
      </div>
      <div
        style={{
          width: "100%",
          maxWidth: 360,
          display: "flex",
          justifyContent: "center",
          gap: "10px",
        }}
      >
        <button type="submit" style={{ padding: "8px 16px" }}>
          Save
        </button>
        {editingId && (
          <button
            type="button"
            onClick={handleCancel}
            style={{ padding: "8px 16px" }}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};
