import { createProject } from "./project.js";
import { createTodo } from "./todo.js";

const defaultProject = createProject("Default");

defaultProject.todos.push(
  createTodo({
    title: "Finish Todo app layout",
    description: "Create the basic UI structure",
    dueDate: "2026-03-30",
    priority: "high",
  }),
  createTodo({
    title: "Create project module",
    description: "Make a factory for projects",
    dueDate: "2026-03-31",
    priority: "medium",
  }),
  createTodo({
    title: "Read about localStorage",
    description: "Prepare persistence for the app",
    dueDate: "",
    priority: "low",
  }),
);

export const state = {
  projects: [defaultProject],
  selectedProjectId: defaultProject.id,
  selectedTodoId: null,
};
