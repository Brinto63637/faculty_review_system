import { db } from "../config/db.js";

export const getAllFaculty = () => {
  return db.query("SELECT * FROM faculty");
};

export const addFaculty = (id, name, dept, subjects) => {
  return db.query(
    "INSERT INTO faculty VALUES ($1,$2,$3,$4)",
    [id, name, dept, subjects]
  );
};
