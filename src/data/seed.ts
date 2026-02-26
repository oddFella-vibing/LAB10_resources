//export type User = { id: number; username: string; password: string };
//export type TodoItem = { id: number; name: string };

// export const seedUsers: User[] = [
//   { id: 1, username: "user1", password: "password1" },
//   { id: 2, username: "user2", password: "password2" },
// ];

// // In-memory ToDo items (shared for all users in this demo)
// export let todoItems: TodoItem[] = [
//   { id: 1, name: "Buy food" },
//   { id: 2, name: "Read book" },
//   { id: 3, name: "Do LAB12" },
// ];

// export function addTodo(name: string) {
//   const maxId = todoItems.reduce((m, it) => Math.max(m, it.id), 0);
//   todoItems.push({ id: maxId + 1, name });
// }

// export function deleteTodo(id: number) {
//   todoItems = todoItems.filter((it) => it.id !== id);
// }
import fs from "fs";
import path from "path";
import { TodoItem } from "../models/todoModels";



const DATA_PATH = path.join(__dirname, "todos.json");

// --- Helper: Read the whole file ---
const getData = () => {
  const content = fs.readFileSync(DATA_PATH, "utf-8");
  return JSON.parse(content);
};

// --- User Logic ---
export const getSeedUsers = () => getData().users;
export const getTodoItems = () => getData().todos;
// --- Todo Logic ---
export function addTodo(name: string) {
  const data = getData();
  const maxId = data.todos.reduce(
    (m: number, it: TodoItem) => Math.max(m, it.id),
    0,
  );

  data.todos.push({ id: maxId + 1, name });

  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

export function deleteTodo(id: number) {
  const data = getData();
  data.todos = data.todos.filter((it: TodoItem) => it.id !== id);

  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}
