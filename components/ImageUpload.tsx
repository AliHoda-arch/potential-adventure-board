"use client";

import { useState } from "react";
import imageCompression from "browser-image-compression";
import { Upload, X, ImageIcon } from "lucide-react";

type ImageUploadProps = {
  currentImages?: string[];
};

export default function ImageUpload({ currentImages = [] }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [images, setImages] = useState<string[]>(currentImages);

  async function uploadImages(files: File[]) {
    if (!files.length) return;

    setUploading(true);

    try {
      const compressedFiles: File[] = [];

      for (const file of files) {
        const compressedFile = await imageCompression(file, {
          maxSizeMB: 1,
          maxWidthOrHeight: 1200,
        });

        compressedFiles.push(compressedFile);
      }

      const formData = new FormData();

      for (const file of compressedFiles) {
        formData.append("files", file);
      }

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        console.error(data.error);
        return;
      }

      if (data.urls) {
        setImages((prev) => [...prev, ...data.urls]);
      }
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setUploading(false);
    }
  }

  async function handleFiles(files?: FileList | null) {
    if (!files || files.length === 0) return;

    await uploadImages(Array.from(files));
  }

  function removeImage(index: number) {
    setImages((prev) => prev.filter((_, imageIndex) => imageIndex !== index));
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-semibold text-stone-800">
        Upload Images
      </label>

      {/* Upload area */}

      <label
        className="
          flex
          cursor-pointer
          flex-col
          items-center
          justify-center
          rounded-xl
          border-2
          border-dashed
          border-stone-300
          bg-stone-50
          px-5
          py-10
          text-center
          transition
          hover:border-emerald-600
          hover:bg-emerald-50
        "
      >
        <div
          className="
            mb-3
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-white
            shadow-sm
          "
        >
          <Upload className="h-6 w-6 text-emerald-700" />
        </div>

        <p className="text-sm font-semibold text-stone-700">
          Click to upload images
        </p>

        <p className="mt-1 text-xs text-stone-500">PNG, JPG up to 1MB each</p>

        <input
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </label>

      {/* Image previews */}

      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={`${image}-${index}`}
              className="
                overflow-hidden
                rounded-xl
                border
                border-stone-200
                bg-white
                shadow-sm
              "
            >
              <div className="relative">
                <img
                  src={image}
                  alt={`Preview ${index + 1}`}
                  className="h-40 w-full object-cover"
                />

                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="
                    absolute
                    right-2
                    top-2
                    flex
                    h-8
                    w-8
                    items-center
                    justify-center
                    rounded-full
                    bg-white
                    shadow
                    hover:bg-stone-100
                  "
                >
                  <X className="h-4 w-4 text-stone-700" />
                </button>
              </div>

              <div className="flex items-center gap-2 p-3">
                <ImageIcon className="h-4 w-4 text-emerald-700" />

                <p className="truncate text-xs font-medium text-stone-700">
                  Image {index + 1}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {uploading && (
        <div
          className="
            rounded-lg
            bg-emerald-50
            px-4
            py-3
            text-sm
            font-medium
            text-emerald-700
          "
        >
          Uploading images...
        </div>
      )}

      {/* Send URLs to parent form */}

      <input
        type="hidden"
        name="imageUrls"
        value={JSON.stringify(images)}
        readOnly
      />
    </div>
  );
}
