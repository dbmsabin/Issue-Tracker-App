import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      minlength: [3, "Name must contain atleast 3 characters"],
      required: [true, "Name is required"],
      unique: [true, "Project name must be unique"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      maxlegth: [500, "Description can not exceed 500 characters"],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    key: {
      type: String,
      required: true,
      unique: true,
    },
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);
export default Project;
