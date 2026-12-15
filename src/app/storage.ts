// Свой адаптер вместо `redux-persist/lib/storage`: тот CommonJS-модуль
// при сборке Vite 8 импортируется как объект без getItem → белый экран.
export const storage = {
  getItem: (key: string): Promise<string | null> =>
    Promise.resolve(localStorage.getItem(key)),
  setItem: (key: string, value: string): Promise<void> =>
    Promise.resolve(localStorage.setItem(key, value)),
  removeItem: (key: string): Promise<void> =>
    Promise.resolve(localStorage.removeItem(key)),
};
