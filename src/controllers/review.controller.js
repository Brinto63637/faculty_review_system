import { db } from "../config/db.js";

/**
 * Show submit review form
 */
export const reviewForm = async (req, res) => {
  const facultyResult = await db.query("SELECT * FROM faculty");
  res.render("submit-review", {
    faculties: facultyResult.rows
  });
};

/**
 * Handle review submission
 */
export const submitReview = async (req, res) => {
  const {
    faculty_id,
    rating,
    project_rating,
    teaching_rating,
    materials_uploading_rating,
    comments
  } = req.body;

  // Fetch faculty name
  const facultyResult = await db.query(
    "SELECT name FROM faculty WHERE faculty_id = $1",
    [faculty_id]
  );

  if (facultyResult.rows.length === 0) {
    return res.status(400).send("Invalid Faculty ID");
  }

  const faculty_name = facultyResult.rows[0].name;

  await db.query(
    `INSERT INTO reviews (
        faculty_id,
        faculty_name,
        student_id,
        rating,
        project_rating,
        teaching_rating,
        materials_uploading_rating,
        comments,
        date
     )
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,CURRENT_DATE)`,
    [
      faculty_id,
      faculty_name,
      req.session.userId,
      rating,
      project_rating,
      teaching_rating,
      materials_uploading_rating,
      comments
    ]
  );

  res.redirect("/submit-review");
};

/**
 * View all reviews
 */
export const viewReviews = async (req, res) => {
  const result = await db.query(`
    SELECT
      faculty_name,
      rating,
      project_rating,
      teaching_rating,
      materials_uploading_rating,
      comments,
      date
    FROM reviews
    ORDER BY date DESC
  `);

  res.render("view-reviews", {
    reviews: result.rows
  });
};
