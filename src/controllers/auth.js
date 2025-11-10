import { uploadFile } from "../utils/cloudinary.js";

export const registerController = async (req, res) => {
    let profile_picture = ""
    let cover_picture = ""
    const profile_picture_path = req.files.profile_picture[0].path
    const cover_picture_path = req.files.cover_picture[0].path
    if(profile_picture_path){
        try {
            await uploadFile(profile_picture_path)
        } catch (error) {
            console.log(error)
        }
    }
};