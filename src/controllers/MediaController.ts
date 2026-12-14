import {Request,Response} from 'express';
import {supabase} from '../config/supabase.js';

export const media=async(req:Request, res:Response)=>{
    try{
        const videocount=Number(req.body.videocount ?? 0);
        if(videocount>=10){
            return res.status(403).json({
message:"you have reached your dayly video upload limit"

            });

        }
        else{
            return res.status(200).json({
                message:"You still have room to upload a video. ",
                remaining: 10-videocount
            });
        }
    }
    catch (error) {
  const message = error instanceof Error ? error.message : "Internal error";
  return res.status(500).json({ message });
}
    }