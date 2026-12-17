import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "../../../lib/mongodb";
import User from "../../../models/User";

export async function POST(request) {
    await connectDB();
    const { email, password } = await request.json();

    const existing = await User.findOne({ email });
    if (existing) {
        return NextResponse.json(
            { message: "Email already registered" },
            { status: 400 }
        );   
    }

    const hashed = await bcrypt.hash(password, 10);
    await User.create({ email, password: hashed });

    return NextResponse.json({ message: "Registered" }, { status: 201 });
}