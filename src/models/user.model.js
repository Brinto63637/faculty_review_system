import { db } from "../config/db.js";

export const createUser = (name, email, password) => {
  return db.query(
    "INSERT INTO users (name, email, password) VALUES ($1,$2,$3)",
    [name, email, password]
  );
};

export const findUserByEmail = (email) => {
  return db.query("SELECT * FROM users WHERE email=$1", [email]);
};
