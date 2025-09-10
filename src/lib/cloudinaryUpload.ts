import axios from "axios"

export async function uploadToCloudinary(file: File) {

    //1. Get signature

    const { data: signData } = await axios.get("/api/cloudinary-sign");

    const {signature, timestamp, cloudName, apiKey } = signData;


    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", apiKey);
    formData.append("timestamp", timestamp);
    formData.append("signature", signature);

// 3. Upload with Axios 

    const {data} = await axios.post(

    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    formData,
    {
        headers: {"Content-Type": "multipart/form-data"},
    }
    );


return {
    url: data.secure_url as string,
    publicId: data.public_id as string,
}

}