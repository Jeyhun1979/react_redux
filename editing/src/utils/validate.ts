export const validateForm = (name: string, price: string) => {
  const errors: { [key: string]: string } = {};

  if (name.length < 2) errors.name = 'Минимум 2 символа';
  if (!price || isNaN(Number(price)) || Number(price) <= 0)
    errors.price = 'Цена должна быть числом больше 0';

  return errors;
};