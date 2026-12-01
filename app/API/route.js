import { NextResponse } from "next/server";

export async function DELETE(request) {
  try {
    const body = await request.json();

    return NextResponse.json({
      message: "Data deleted successfully",
      data: body
    });

  } catch (error) {
    return NextResponse.json(
      { message: "Error deleting data" },
      { status: 500 }
    );
  }
}