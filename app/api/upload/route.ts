import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { supabase } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const BUCKET = formData.get("bucket")?.toString() ?? "post-images";

    const files = formData.getAll("files") as File[];

    if (!files.length) {
      return NextResponse.json(
        {
          error: "No files uploaded.",
        },
        {
          status: 400,
        },
      );
    }

    const uploadedUrls: string[] = [];

    for (const file of files) {
      if (!(file instanceof File)) {
        continue;
      }

      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);

      const extension = file.name.split(".").pop() || "jpg";

      const filename = `${randomUUID()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from(BUCKET)
        .upload(filename, buffer, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) {
        console.error("SUPABASE UPLOAD ERROR:", uploadError);

        return NextResponse.json(
          {
            error: uploadError.message,
          },
          {
            status: 500,
          },
        );
      }

      const { data } = supabase.storage.from(BUCKET).getPublicUrl(filename);

      uploadedUrls.push(data.publicUrl);
    }

    return NextResponse.json({
      urls: uploadedUrls,
    });
  } catch (error) {
    console.error("UPLOAD ERROR:", error);

    return NextResponse.json(
      {
        error: "Upload failed.",
      },
      {
        status: 500,
      },
    );
  }
}
