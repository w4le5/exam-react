import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../../api/types';

/**
 * DummyJSON только имитирует создание: на сервере запись не появится,
 * а id у всех новых записей одинаковый. Поэтому созданных сотрудников
 * храним здесь (с локальным id) и подмешиваем в начало первой страницы списка.
 */
interface CreatedState {
  items: User[];
}

const initialState: CreatedState = { items: [] };

const createdSlice = createSlice({
  name: 'created',
  initialState,
  reducers: {
    addCreated(state, action: PayloadAction<User>) {
      state.items.unshift(action.payload);
    },
  },
});

export const { addCreated } = createdSlice.actions;
export default createdSlice.reducer;
