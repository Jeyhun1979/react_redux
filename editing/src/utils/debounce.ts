export const debounce = <T extends (...args: string[]) => void>(
  func: T,
  delay: number
) => {
  let timeoutId: number;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = window.setTimeout(() => func(...args), delay);
  };
};