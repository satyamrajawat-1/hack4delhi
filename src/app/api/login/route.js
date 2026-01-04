import prisma from "../../lib/prisma";
import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs"
import { NextRequest , NextResponse } from "next/server";

export async function POST(request){
    try {
        const reqBody = await request.json()
        const{email , password} = reqBody
        const user = await prisma.user.findUnique({
      where: { email },
    });
        if(!user){
            NextResponse.json({error: "User does not exist"}, {status: 400})
        }
    
        const validPassword = await bcryptjs.compare(password.toString(),user.password)
        if(!validPassword){
                return NextResponse.json({error: "Invalid password"}, {status: 400})
            }
    
        const tokenData = {
            id:user._id,
            username:user.username,
            email:user.email
        }
    
        const token = jwt.sign(tokenData ,process.env.JWT_SECRET , {expiresIn:"7d"})
        const response = NextResponse.json({
                message: "Login successful",
                success: true,
            },{status:200})
        response.cookies.set("refreshToken" , token , {
            httpOnly:true,
        })
    
        return response
    } catch (error) {
        return NextResponse.json({error: error.message}, {status: 500})
    }
}