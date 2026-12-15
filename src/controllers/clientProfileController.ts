import { Request, Response } from "express";
import { supabase } from "../config/supabase.js";

export const clientProfile = async (req: Request, res: Response) => {
  try {
    const { userId, fullName, phonenumber, email } = req.body;

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required",
      });
    }

    const { data, error } = await supabase
      .from("customer")
      .update({ fullName, phonenumber, email })
      .eq("id", userId)
      .select()
      .single();

    if (error) {
      return res.status(400).json({
        error: error.message,
      });
    }

    return res.status(200).json({
      message: "Profile update successful",
      profile: data,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Internal error";
    return res.status(500).json({ message });
  }
};