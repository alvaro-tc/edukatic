import { clerkClient } from "@clerk/express";

// Middleware (protect educator route)

export const protectEducator = async(req,res, next) => {
    try {
        const userId = req.auth.userId
        if(!userId){
            return res.json({success: false, message: 'Unauthorized: no userId in request'})
        }
        const response = await clerkClient.users.getUser(userId)

        if(!response){
            return res.json({success: false, message: 'Unauthorized: user not found'})
        }

        if(response.publicMetadata.role !== 'educator'){
            return res.json({success: false, message:"Unauthorized Access!"})
        }

        return next()

    } catch (error) {
        res.json({success: false, message:error.message})
    }
}