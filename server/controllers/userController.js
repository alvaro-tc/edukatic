import Stripe from "stripe"
import Course from "../models/Course.js"
import { Purchase } from "../models/Purchase.js"
import User from "../models/User.js"
import { CourseProgress } from "../models/CourseProgress.js"
import { clerkClient } from '@clerk/express';

// Get users data
export const getUserData = async(req,res)=>{
    try {
        const userId = req.auth.userId
        // Ensure local user exists (sync from Clerk if needed)
        const user = await User.findById(userId)
        if(!user){
            // Try to fetch from Clerk and upsert
            try{
                const clerkUser = await clerkClient.users.getUser(userId)
                if(clerkUser){
                    const userPayload = {
                        _id: clerkUser.id,
                        email: clerkUser.emailAddresses?.[0]?.emailAddress || '',
                        name: `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim(),
                        imageUrl: clerkUser.profileImageUrl || 'https://www.gravatar.com/avatar/?d=mp',
                    }
                    await User.findByIdAndUpdate(clerkUser.id, userPayload, { upsert: true, new: true, setDefaultsOnInsert: true })
                }
            } catch(err){
                return res.json({success: false, message: 'User not found!'})
            }
        }

        return res.json({success: true, user});
    } catch (error) {
        res.json({success: false, message:error.message})
    }
}

// User enrolled course with lecture link

export const userEnrolledCourses = async (req,res)=>{
    try {
        const userId = req.auth.userId
        // Ensure local user exists
        let userData = await User.findById(userId).populate('enrolledCourses')
        if(!userData){
            try{
                const clerkUser = await clerkClient.users.getUser(userId)
                if(clerkUser){
                    const userPayload = {
                        _id: clerkUser.id,
                        email: clerkUser.emailAddresses?.[0]?.emailAddress || '',
                        name: `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim(),
                        imageUrl: clerkUser.profileImageUrl || 'https://www.gravatar.com/avatar/?d=mp',
                    }
                    await User.findByIdAndUpdate(clerkUser.id, userPayload, { upsert: true, new: true, setDefaultsOnInsert: true })
                    userData = await User.findById(userId).populate('enrolledCourses')
                }
            } catch(err){
                return res.json({success: false, message: 'User not found!'})
            }
        }

        return res.json({success:true, enrolledCourses: userData.enrolledCourses})


    } catch (error) {
        res.json({success: false, message:error.message})
    }
}


// Purchase course

export const purchaseCourse = async (req,res) => {
    try {
        const {courseId} = req.body
        const {origin} = req.headers
        const userId = req.auth.userId;

        // Ensure local user exists before performing purchase
        let userData = await User.findById(userId)
        if(!userData){
            try{
                const clerkUser = await clerkClient.users.getUser(userId)
                if(clerkUser){
                    const userPayload = {
                        _id: clerkUser.id,
                        email: clerkUser.emailAddresses?.[0]?.emailAddress || '',
                        name: `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim(),
                        imageUrl: clerkUser.profileImageUrl || 'https://www.gravatar.com/avatar/?d=mp',
                    }
                    await User.findByIdAndUpdate(clerkUser.id, userPayload, { upsert: true, new: true, setDefaultsOnInsert: true })
                    userData = await User.findById(userId)
                }
            } catch(err){
                return res.json({success: false, message: 'Data Not Found'})
            }
        }

        const courseData = await Course.findById(courseId)
        if(!userData || !courseData)
        {
            return res.json({success: false, message: "Data Not Found"})
        }

        const finalAmount = parseFloat((courseData.coursePrice - courseData.discount * courseData.coursePrice / 100).toFixed(2));

        // If the course is free, create a completed purchase and enroll the user immediately
        if (finalAmount === 0) {
            const purchaseData = {
                courseId: courseData._id,
                userId,
                amount: finalAmount,
                status: 'completed'
            }

            const newPurchase = await Purchase.create(purchaseData);

            // add user to course enrolledStudents and vice-versa
            if (!courseData.enrolledStudents.includes(userId)) {
                courseData.enrolledStudents.push(userId);
                await courseData.save();
            }

            if (!userData.enrolledCourses.includes(courseData._id)) {
                userData.enrolledCourses.push(courseData._id);
                await userData.save();
            }

            return res.json({ success: true, session_url: `${origin}/loading/my-enrollments`, message: 'Enrolled in free course' });
        }

        const purchaseData = {
            courseId: courseData._id,
            userId,
            amount: finalAmount,
        }

        const newPurchase = await Purchase.create(purchaseData);

        // stripe gateway initialize
        const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY)
        // Guard against missing CURRENCY env var
        const currency = (process.env.CURRENCY || 'USD').toLowerCase();
        
        // creating line items to for stripe
        const line_items = [{
            price_data:{
                currency,
                product_data:{
                    name: courseData.courseTitle
                },
                unit_amount: Math.floor( newPurchase.amount ) * 100
            },
            quantity: 1
        }]

        const session = await stripeInstance.checkout.sessions.create({
            success_url: `${origin}/loading/my-enrollments`,
            cancel_url: `${origin}/`,
            payment_method_types: ['card'],
            line_items: line_items,
            mode: 'payment',
            metadata: {
                purchaseId: newPurchase._id.toString()
            }
        })

        res.json({success: true, session_url: session.url})


    } catch (error) {
        res.json({success: false, message:error.message})
    }
}

// Update user Course progress

export const updateUserCourseProgress = async(req,res)=>{
    try {
        const userId = req.auth.userId
        const {courseId, lectureId} = req.body
        const progressData = await CourseProgress.findOne({userId, courseId})

        if(progressData){
            if(progressData.lectureCompleted.includes(lectureId)){
                return res.json({success: true, message: "Lecture Already Completed"})
            }
            
            progressData.lectureCompleted.push(lectureId)
            progressData.completed = true
            await progressData.save()
        }
        else{
            await CourseProgress.create({
                userId,
                courseId,
                lectureCompleted: [lectureId]

            })
        }
        res.json({success:true, message: 'Progress Updated'})
    } catch (error) {
        res.json({success: false, message:error.message})
    }
}

// get user course progress

export const getUserCourseProgress = async(req,res)=>{
    try {
        const userId = req.auth.userId
        const {courseId} = req.body
        const progressData = await CourseProgress.findOne({userId, courseId})
        res.json({success: true, progressData})
    } catch (error) {
        res.json({success: false, message:error.message})
    }
}


// Add user ratings to course

export const addUserRating = async (req,res)=>{
    try {
        const userId = req.auth.userId
        const {courseId, rating} = req.body
        // console.log("UserId", courseId);
        // console.log("courseId", courseId);
        // console.log("rating", rating);
        

        if(!courseId || !userId || !rating || rating < 1 || rating > 5)
        {
            res.json({success: false, message:"Invalid details"})
        }

        const course = await Course.findById(courseId)
        if(!course){
            return res.json({success: false, message:"Course Not found!"})
        }

        const user = await User.findById(userId)

        if(!user || !user.enrolledCourses.includes(courseId)){
            return res.json({success: false, message:"User has not purchased this course."})
        }

        const existingRatingIndex = course.courseRatings.findIndex(r => r.userId === userId)
        if(existingRatingIndex > -1){
            course.courseRatings[existingRatingIndex].rating = rating;
        }
        else{
            course.courseRatings.push({userId,rating});
        }

        // await courseData.save()
        await course.save()
        res.json({success: true, message:"Rating Added"})

    } catch (error) {
        res.json({success: false, message: error.message});
    }
}

// Sync (upsert) user from Clerk to MongoDB
export const syncUser = async (req, res) => {
    try {
        const userId = req.auth.userId;
        if(!userId) return res.json({ success: false, message: 'No userId in request' });

        const clerkUser = await clerkClient.users.getUser(userId);
        if(!clerkUser) return res.json({ success: false, message: 'Clerk user not found' });

        const userPayload = {
            _id: clerkUser.id,
            email: clerkUser.emailAddresses?.[0]?.emailAddress || '',
            name: `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim(),
            imageUrl: clerkUser.profileImageUrl || 'https://www.gravatar.com/avatar/?d=mp',
        };

        const updated = await User.findByIdAndUpdate(clerkUser.id, userPayload, { upsert: true, new: true, setDefaultsOnInsert: true });
        return res.json({ success: true, user: updated });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}