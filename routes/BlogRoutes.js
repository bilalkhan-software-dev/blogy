import { Router } from "express";
import { authenticate, authorize } from "../middleware/Auth.js";
import BlogController from "../controllers/BlogController.js";

const BlogRoutes = Router();

BlogRoutes.post(
  "/",
  authenticate,
  authorize("USER", "ADMIN"),
  BlogController.createBlog
);

BlogRoutes.put(
  "/:id",
  authenticate,
  authorize("USER", "ADMIN"),
  BlogController.updateBlog
);

BlogRoutes.delete(
  "/:id",
  authenticate,
  authorize("USER", "ADMIN"),
  BlogController.deleteBlog
);

BlogRoutes.get("/", BlogController.getAllBlogs);
BlogRoutes.get("/user/",
  authenticate, authorize("USER","ADMIN"),
  BlogController.getUserBlogs
);
BlogRoutes.get("/:id", BlogController.getBlogById);



export default BlogRoutes;
