import { Request, Response } from "express";
import { supabase } from "../config/supabase.js";

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const { userId, location, phone, bio } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "userId is required.",
      });
    }

    const { data, error } = await supabase
      .from("hairdresser")
      .update({ location, phone, bio })
      .eq("id", userId)
      .select()
      .single();

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    return res.status(200).json({
      message: "Profile updated successfully.",
      profile: data,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Internal error";
    return res.status(500).json({ message });
  }
};