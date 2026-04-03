import express from "express";
import session from "express-session";
import bodyParser from "body-parser";
import path from "path";

import authRoutes from "./routes/auth.routes.js";
import facultyRoutes from "./routes/faculty.routes.js";
import reviewRoutes from "./routes/review.routes.js";

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views", path.join(path.resolve(), "src/views"));

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

// 🔥 MUST BE BEFORE ROUTES
app.use((req, res, next) => {
  res.locals.userRole = req.session.role || null;
  next();
});

// Routes
app.use("/", authRoutes);
app.use("/", facultyRoutes);
app.use("/", reviewRoutes);

export default app;
