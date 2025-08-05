import axios from "axios";
import userModel from "../models/userModel.js";
import FormData from 'form-data';

export const generateImage = async (req, res) => {
    try {
        // ✅ 1. GET userId FROM THE AUTH MIDDLEWARE, NOT THE BODY
        const userId = req.user.id;
        const { prompt } = req.body;

        // Check if a prompt was provided
        if (!prompt) {
            return res.status(400).json({ success: false, message: 'Prompt is required.' });
        }

        const user = await userModel.findById(userId);

        // Check if the user exists in the database
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found.' });
        }

        // ✅ 2. CORRECTED THE CREDIT BALANCE CHECK
        if (user.creditBalance <= 0) {
            return res.status(400).json({ success: false, message: 'Insufficient credits', creditBalance: user.creditBalance });
        }

        const formData = new FormData();
        formData.append('prompt', prompt);

        // Call the external API to generate the image
        const { data } = await axios.post('https://clipdrop-api.co/text-to-image/v1', formData, {
            headers: {
                'x-api-key': process.env.CLIPDROP_API_KEY // Ensure your .env variable is named correctly
            },
            responseType: 'arraybuffer'
        });

        // Convert the image data to a base64 string for the frontend
        const base64Image = Buffer.from(data, 'binary').toString('base64');
        const resultImage = `data:image/png;base64,${base64Image}`;

        // ✅ 3. USE A SAFER, ATOMIC OPERATION TO DEDUCT THE CREDIT
        const updatedUser = await userModel.findByIdAndUpdate(
            user._id, 
            { $inc: { creditBalance: -1 } },
            { new: true } // This option returns the updated document
        );

        res.json({
            success: true,
            message: "Image Generated",
            creditBalance: updatedUser.creditBalance, // Send the new, updated balance
            resultImage
        });

  } catch(error){
        // ✅ CHANGE THIS LINE from error.message to just error
        console.log("Image Generation Error:", error); 
        res.status(500).json({ success: false, message: "An error occurred during image generation." });
    }
}