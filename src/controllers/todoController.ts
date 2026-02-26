import { Request, Response } from "express";
import { addTodo, deleteTodo, getTodoItems } from "../data/seed";

export const addItem = (req: Request, res: Response) => {
  addTodo(req.body.newItem);
  res.redirect("todos");
};
export const deleteItem = (req: Request, res: Response) => {
  const id = Number(req.body.checkbox);
  if (!Number.isNaN(id)) deleteTodo(id);
  res.redirect("/todos");
};
export const getItems = (req: Request, res: Response) => {
  res.render("list", {
    listTitle: "Today",
    username: req.session.username,
    items: getTodoItems(),
  });
};
