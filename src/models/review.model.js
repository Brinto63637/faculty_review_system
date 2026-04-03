import { db } from "../config/db.js";

export const addReview = (
  facultyId,
  facultyName,
  studentId,
  rating,
  projectRating,
  teachingRating,
  materialsRating,
  comments
) => {
  return db.query(
    `INSERT INTO reviews 
     (faculty_id, faculty_name, student_id, rating,
      project_rating, teaching_rating, materials_uploading_rating, comments, date)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,CURRENT_DATE)`,
    [
      facultyId,
      facultyName,
      studentId,
      rating,
      projectRating,
      teachingRating,
      materialsRating,
      comments
    ]
  );
};


export const getReviews = () => {
  return db.query(`
    SELECT faculty.name, reviews.rating, reviews.comments
    FROM reviews
    JOIN faculty ON faculty.faculty_id = reviews.faculty_id
  `);
};
