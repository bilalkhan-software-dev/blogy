import ResourceNotFoundException from "../exception/ResourceNotFoundException.js";
import UnAuthorizedException from "../exception/UnAuthorizedException.js";
import BlogService from "../services/BlogService.js";

class BlogController {
  createBlog = async (req, res) => {
    try {
      const userId = req.user.userId;
      const blogData = req.body;
      const blog = await BlogService.createBlog(blogData, userId);

      return res.status(201).json({
        success: true,
        message: "Blog created successfully",
        data: blog,
      });
    } catch (error) {
      if (error.name === "ValidationError") {
        return res.status(400).json({
          success: false,
          message: "Validation Error",
          errors: error.errors,
        });
      }

      return res.status(500).json({
        success: false,
        message: "Error creating blog",
        error: error.message,
      });
    }
  };

  getBlogById = async (req, res) => {
    try {
      const { id } = req.params;
      const blog = await BlogService.getBlogById(id);

      return res.status(200).json({
        success: true,
        message: "Blog retrieved successfully",
        data: blog,
      });
    } catch (error) {
      if (error instanceof ResourceNotFoundException) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }

      if (error.name === "CastError") {
        return res.status(400).json({
          success: false,
          message: "Invalid blog ID format",
        });
      }

      return res.status(500).json({
        success: false,
        message: "Error retrieving blog",
        error: error.message,
      });
    }
  };

  getAllBlogs = async (req, res) => {
    try {
      const page = parseInt(req.query.page) || 1;
      const size = parseInt(req.query.size) || 10;

      const blogs = await BlogService.getAllBlogs(page, size);

      return res.status(200).json({
        success: true,
        message: "Blogs retrieved successfully",
        data: blogs,
        page,
        size,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error retrieving blogs",
        error: error.message,
      });
    }
  };

  updateBlog = async (req, res) => {
    try {
      const userId = req.user.userId;
      const { id } = req.params;
      const blogData = req.body;

      const updatedBlog = await BlogService.updateBlog(userId, id, blogData);

      return res.status(200).json({
        success: true,
        message: "Blog updated successfully",
        data: updatedBlog,
      });
    } catch (error) {
      if (error instanceof ResourceNotFoundException) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }

      if (error instanceof UnAuthorizedException) {
        return res.status(403).json({
          success: false,
          message: error.message,
        });
      }

      if (error.name === "ValidationError") {
        return res.status(400).json({
          success: false,
          message: "Validation Error",
          errors: error.errors,
        });
      }

      return res.status(500).json({
        success: false,
        message: "Error updating blog",
        error: error.message,
      });
    }
  };

  deleteBlog = async (req, res) => {
    try {
      const userId = req.user.userId;
      const { id } = req.params;

      await BlogService.deleteBlog(userId, id);

      return res.status(200).json({
        success: true,
        message: "Blog deleted successfully",
      });
    } catch (error) {
      if (error instanceof ResourceNotFoundException) {
        return res.status(404).json({
          success: false,
          message: error.message,
        });
      }

      if (error instanceof UnauthorizedException) {
        return res.status(403).json({
          success: false,
          message: error.message,
        });
      }

      return res.status(500).json({
        success: false,
        message: "Error deleting blog",
        error: error.message,
      });
    }
  };

  getUserBlogs = async (req, res) => {
    try {

      const userId = req.user.userId;
      const blogs = await BlogService.getBlogsByUser(userId);
      
      return res.status(200).json({
        success: true,
        message: "User blogs retrieved successfully",
        data: blogs,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error retrieving user blogs",
        error: error.message,
      });
    }
  };

  searchBlogs = async (req, res) => {
    try {
      const { q } = req.query;

      if (!q || q.trim() === "") {
        return res.status(400).json({
          success: false,
          message: "Search query is required",
        });
      }

      const blogs = await BlogService.searchBlogs(q.trim());

      return res.status(200).json({
        success: true,
        message: "Blogs retrieved successfully",
        data: blogs,
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error searching blogs",
        error: error.message,
      });
    }
  };
}

export default new BlogController();
