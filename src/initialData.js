const initialData = {
  list_items: {
    "item-1": { id: "item-1", content: "https://www.khanacademy.org/" },
    "item-2": {
      id: "item-2",
      content: "https://www.desmos.com/scientific?lang=en",
    },
  },
  columns: {
    "column-1": {
      id: "column-1",
      title: "Math Resources",
      itemIds: ["item-1", "item-2"],
    },
    "column-2": {
      id: "column-2",
      title: "Coding Resources",
      itemIds: [],
    },
  },
  columnOrder: ["column-1", "column-2"],
};

export default initialData;
