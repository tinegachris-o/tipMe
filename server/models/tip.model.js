import mongoose from "mongoose";

const tipSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: "KES", // or USD, depending on how global you wanna go
    },
    message: {
      type: String,
      maxlength: 300,
    },
    paymentMethod: {
      type: String,
      enum: ["mpesa", "card"],
      required: true,
    },
    isPaid: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // automatically adds createdAt and updatedAt
  }
);

const Tip = mongoose.model("Tip", tipSchema);

export default Tip;
