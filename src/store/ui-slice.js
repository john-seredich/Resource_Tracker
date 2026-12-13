import { createSlice } from "@reduxjs/toolkit";

import initialData from "../initialData";

const uiSlice = createSlice({
  name: "ui",
  initialState: initialData,
  reducers: {
    moveItem(state, action) {
      const newColumn = action.payload;

      return {
        ...state,
        columns: {
          ...state.columns,
          ...newColumn,
        },
      };
    },
    createItem(state, action) {
      const newItemData = action.payload;
      const id = `item-${Object.keys(state.list_items).length + 1}`;
      const columnId = action.payload.columnId;

      console.log(columnId);
      console.log(id);

      return {
        ...state,
        list_items: {
          ...state.list_items,
          [id]: { id: `${id}`, content: newItemData.content },
        },
        columns: {
          ...state.columns,
          [columnId]: {
            ...state.columns[columnId],
            itemIds: [...state.columns[columnId].itemIds, id],
          },
        },
      };
    },
    createList(state, action) {
      const id = `column-${Object.keys(state.columns).length + 1}`;
      const title = action.payload.title;

      return {
        ...state,
        columns: {
          ...state.columns,
          [id]: {
            id: id,
            title: title,
            itemIds: [],
          },
        },
        columnOrder: [...state.columnOrder, id],
      };
    },
    renameList(state, action) {
      const id = action.payload.id;
      const title = action.payload.title;

      return {
        ...state,
        columns: {
          ...state.columns,
          [id]: {
            ...state.columns[id],
            title,
          },
        },
      };
    },
    deleteItem(state, action) {
      const { columnId, itemId } = action.payload;

      const { [itemId]: removed, ...remainingItems } = state.list_items;

      return {
        ...state,
        list_items: remainingItems,
        columns: {
          ...state.columns,
          [columnId]: {
            ...state.columns[columnId],
            itemIds: state.columns[columnId].itemIds.filter(
              (id) => id !== itemId,
            ),
          },
        },
      };
    },
    deleteList(state, action) {
      const columnId = action.payload;

      const { [columnId]: removedColumn, ...remainingColumns } = state.columns;

      const remainingItems = { ...state.list_items };
      removedColumn.itemIds.forEach((id) => delete remainingItems[id]);

      return {
        ...state,
        list_items: remainingItems,
        columns: remainingColumns,
        columnOrder: state.columnOrder.filter((id) => id !== columnId),
      };
    },
    replaceState(state, action) {
      return action.payload;
    },
  },
});

export const uiActions = uiSlice.actions;

export default uiSlice;
