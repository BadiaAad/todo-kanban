
export const selectTasksByStatus = (status) => (state) =>
  state.tasks.items.filter(t => t.status === status);

export const selectTaskById = (id) => (state) =>
  state.tasks.items.find(t => t.id === Number(id));