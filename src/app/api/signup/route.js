import prisma from "../../lib/prisma";
import { uploadOnCloudinary } from "../../lib/uploadOnCloudinary";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const formData = await req.formData();

    const companyName = formData.get("companyName");
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const password = formData.get("password");
    const file = formData.get("avatar");

    
    let avatarUrl = null;
    if (file && file.name) {
      avatarUrl = await uploadOnCloudinary(file);
    }

    
    const hashedPassword = await bcrypt.hash(password, 10);

    
    await prisma.user.create({
      data: {
        companyName,
        name,
        email,
        phone,
        password: hashedPassword,
        avatar: avatarUrl,
      },
    });

    return NextResponse.json({ message: "User created successfully!" }, { status: 201 });
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json({ message: "Error creating user" }, { status: 500 });
  }
}
