import mongoose from "mongoose";

const workerSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    phone: {
      type: String,
      required: true,
      unique: true,
    },

    idNumber: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      unique: true,
      lowercase: true,
      required: true,

      sparse: true, // allows null or missing for workers
    },

    password: {
      type: String,
      minlength: 3,
    },

    profilePic: {
      type: String,
      default: "",
    },

    role: {
      type: String,
      enum: ["admin", "worker"],
      default: "worker",
    },

    totalTips: {
      type: Number,
      default: 0,
    },
    mustChangePassword: {
      type: Boolean,
      default: true, // new workers by default must reset password
    },

    receivedTips: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tip",
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.model("Worker", workerSchema);
