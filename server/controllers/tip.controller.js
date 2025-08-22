import Tip from "../models/tip.model.js";
import User from "../models/worker.model.js";

// 🧾 Create a new tip
export const createTip = async (req, res) => {
  try {
    const { sender, receiver, amount, currency, message, paymentMethod } =
      req.body;

    if (!sender || !receiver || !amount || !paymentMethod) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const tip = await Tip.create({
      sender,
      receiver,
      amount,
      currency,
      message,
      paymentMethod,
    });

    // Update receiver's tip history
    await User.findByIdAndUpdate(receiver, {
      $push: { receivedTips: tip._id },
      $inc: { totalTips: amount },
    });

    res.status(201).json({ tip, message: "Tip created successfully" });
  } catch (err) {
    console.error("Error creating tip:", err.message);
    res.status(500).json({ message: "Failed to create tip" });
  }
};

// 📜 Get all tips for a specific user
export const getTipsForUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const tips = await Tip.find({ receiver: userId }).populate(
      "sender",
      "firstname lastname profilePic"
    );

    res.status(200).json(tips);
  } catch (err) {
    console.error("Error fetching tips:", err.message);
    res.status(500).json({ message: "Failed to fetch tips" });
  }
};

// ✅ Optional: Mark tip as paid
export const markTipAsPaid = async (req, res) => {
  try {
    const { tipId } = req.params;

    const updatedTip = await Tip.findByIdAndUpdate(
      tipId,
      { isPaid: true },
      { new: true }
    );

    if (!updatedTip) {
      return res.status(404).json({ message: "Tip not found" });
    }

    res.status(200).json({ tip: updatedTip, message: "Tip marked as paid" });
  } catch (err) {
    console.error("Error updating tip:", err.message);
    res.status(500).json({ message: "Failed to update tip" });
  }
};
