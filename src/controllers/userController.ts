import { Request, Response } from "express";

import { User } from "../models/todoModels";
import { getSeedUsers } from "../data/seed";

export const loadHome = (req: Request, res: Response) => {
  const error =
    req.query.q === "invalid" ? "Invalid username or password" : null;

  res.render("index", { error });
};
export const loginController = (req: Request, res: Response) => {
  const seedUsers = getSeedUsers();
  const username = (req.body.username ?? "").toString().trim();
  const password = (req.body.password ?? "").toString();
  const user = seedUsers.find(
    (u: User) => u.username === username && u.password === password,
  );
  if (!user) return res.redirect("/?q=invalid");
  req.session.userId = user.id;
  req.session.username = user.username;
  res.redirect("/todos");
};
export const logoutController = (req: Request, res: Response) => {
  req.session.destroy(() => res.redirect("/"));
};
