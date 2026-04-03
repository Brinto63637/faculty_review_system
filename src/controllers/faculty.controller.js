import { getAllFaculty, addFaculty } from "../models/faculty.model.js";

export const showFacultyForm = (req, res) => {
  res.render("addfaculty");
};

export const createFaculty = async (req, res) => {
  const { faculty_id, name, department, subjects } = req.body;
  await addFaculty(faculty_id, name, department, subjects);
  res.redirect("/submit-review");
};
