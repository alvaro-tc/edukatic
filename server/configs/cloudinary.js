import {v2 as cloudinary} from 'cloudinary'

const connectCloudinay = async()=>{
    const name = process.env.CLOUDINARY_NAME;
    const key = process.env.CLOUDINARY_API_KEY;
    const secret = process.env.CLOUDINARY_SECRET_KEY;

    if(!name || !key || !secret){
        console.warn('Cloudinary not fully configured. Set CLOUDINARY_NAME, CLOUDINARY_API_KEY and CLOUDINARY_SECRET_KEY in environment.');
        // still call config with whatever is present so SDK behavior is unchanged
        cloudinary.config({ cloud_name: name, api_key: key, api_secret: secret });
        return;
    }

    cloudinary.config({
        cloud_name: name,
        api_key: key,
        api_secret: secret
    });
}

export default connectCloudinay;