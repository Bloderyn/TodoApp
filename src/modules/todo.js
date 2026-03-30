export function createTodo({
  title,
  description = "",
  dueDate = "",
  priority = "low",
  notes = "",
  completed = false,
}) {
  return {
    id: crypto.randomUUID(),
    title,
    description,
    dueDate,
    priority,
    notes,
    completed,
  };
}
