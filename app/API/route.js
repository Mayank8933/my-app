import { NextResponse } from "next/server";

export async function POST(request) {

    const body = await request.json();

    const { name, email } = body;

    return NextResponse.json({
        message: "User created successfully",
        data: {
            name,
            email
        }
    });
}