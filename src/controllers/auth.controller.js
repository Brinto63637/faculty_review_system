import bcrypt from "bcrypt";
import { createUser, findUserByEmail } from "../models/user.model.js";

export const signup = async (req, res) => {
  const { name, email, password } = req.body;
  const hash = await bcrypt.hash(password, 10);
  await createUser(name, email, hash);
  res.redirect("/login");
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const result = await findUserByEmail(email);
  const user = result.rows[0];

  if (user && await bcrypt.compare(password, user.password)) {
    req.session.userId = user.user_id;
    req.session.role = user.role;
    res.redirect("/submit-review");
  } else {
    res.redirect("/login");
  }
};

export const logout = (req, res) => {
  req.session.destroy(() => res.redirect("/"));
};
