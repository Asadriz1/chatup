import { generateStreamToken, upsertStreamUser } from "../lib/stream.js";
import User from "../models/User.js";

export async function getStreamToken(req, res) {
  try {
    // Ensure the user exists in Stream before generating token
    await upsertStreamUser({
      id: req.user._id.toString(),
      name: req.user.fullName,
      image: req.user.profilePic || "",
    });

    const token = generateStreamToken(req.user._id);

    res.status(200).json({ token });
  } catch (error) {
    console.log("Error in getStreamToken controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function ensureStreamUser(req, res) {
  try {
    const { userId } = req.params;
    
    // Find the target user in our database
    const targetUser = await User.findById(userId).select("-password");
    if (!targetUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Ensure both current user and target user exist in Stream
    await Promise.all([
      upsertStreamUser({
        id: req.user._id.toString(),
        name: req.user.fullName,
        image: req.user.profilePic || "",
      }),
      upsertStreamUser({
        id: targetUser._id.toString(),
        name: targetUser.fullName,
        image: targetUser.profilePic || "",
      })
    ]);

    res.status(200).json({ success: true, message: "Stream users ensured" });
  } catch (error) {
    console.log("Error in ensureStreamUser controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
