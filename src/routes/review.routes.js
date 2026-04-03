import express from "express";
import {
  reviewForm,
  submitReview,
  viewReviews
} from "../controllers/review.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";

const router = express.Router();

/**
 * Show submit review form
 * GET /submit-review
 */
router.get("/submit-review", isAuthenticated, reviewForm);

/**
 * Handle review submission
 * POST /submit-review
 */
router.post("/submit-review", isAuthenticated, submitReview);

/**
 * View all reviews
 * GET /view-reviews
 */
router.get("/view-reviews", isAuthenticated, viewReviews);

export default router;
