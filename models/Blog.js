import { model, Schema } from "mongoose";

const blogSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: (true, "Content is required"),
    },
    picture: {
      type: String,
      required: false,
    },
    readTime: {
      type: String,
      required: (true, "Read time is required"),
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      require: false,
      index: true
    },
  },
  {
    timestamps: true,
  }
);

const Blog = model("Blog", blogSchema);

export default Blog;
