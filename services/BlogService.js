import Blog from "../models/Blog.js";
import ResourceNotFoundException from "../exception/ResourceNotFoundException.js";
import UnAuthorizedException from "../exception/UnAuthorizedException.js";

class BlogService {
  createBlog = async (blogData, userId) => {
    const blog = new Blog({
      ...blogData,
      createdBy: userId,
    });
    return await blog.save();
  };

  getBlogById = async (blogId) => {
    console.log("BLOG ID --" ,blogId);
    
    const blog = await Blog.findById(blogId);
    if (!blog) {
      throw new ResourceNotFoundException("Blog not found");
    }
    return blog;
  };

  getAllBlogs = async (page = 1, size = 10) => {
    return await Blog.find()
      .skip((page - 1) * size)
      .limit(size);
  };

  updateBlog = async (authorId, blogId, blogData) => {
    const blog = await this.getBlogById(blogId);

    if (authorId !== blog.createdBy.toString()) {
      throw new UnAuthorizedException(
        "You are not authorized to update this blog"
      );
    }

    // Update fields only if they are provided in blogData
    const updateFields = {};
    if (blogData.title !== undefined) updateFields.title = blogData.title;
    if (blogData.content !== undefined) updateFields.content = blogData.content;
    if (blogData.readTime !== undefined)
      updateFields.readTime = blogData.readTime;

    // Update the blog with the new fields
    Object.assign(blog, updateFields);

    return await blog.save();
  };

  deleteBlog = async (authorId, blogId) => {
    const blog = await this.getBlogById(blogId);

    if (authorId !== blog.createdBy.toString()) {
      throw new UnAuthorizedException(
        "You are not authorized to delete this blog"
      );
    }

    await Blog.findByIdAndDelete(blogId);
  };

  getBlogsByUser = async (userId) => {
    return await Blog.find({ createdBy: userId });
  };


  searchBlogs = async (searchTerm) => {
    return await Blog.find({
      $or: [
        { title: { $regex: searchTerm, $options: "i" } },
        { content: { $regex: searchTerm, $options: "i" } },
      ],
    });
  };
}

export default new BlogService();
