import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    

    const file = formData.get("file") as File;

    const oldImage = formData.get("oldImage") as string;

    if (!file) {
      return NextResponse.json(
        { error: "No file" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    const fileName = `${Date.now()}-${file.name}`;

    const result = await supabase.storage
      .from("post-images")
      .upload(fileName, buffer, {
        contentType: file.type,
      });

    console.log("UPLOAD RESULT:", result);

    if (result.error) {
      return NextResponse.json(
        { error: result.error.message },
        { status: 500 }
      );
    }

    const { data } = supabase.storage
      .from("post-images")
      .getPublicUrl(fileName);

    
      if (oldImage) {
  const oldPath = oldImage.split("/post-images/")[1];

  if (oldPath) {
    await supabase.storage
      .from("post-images")
      .remove([oldPath]);
  }
}

    return NextResponse.json({
      url: data.publicUrl,
    });

  } catch (error) {
    console.error("UPLOAD ERROR:", error);

    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}