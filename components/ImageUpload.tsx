"use client";

import { useState } from "react";
import imageCompression from "browser-image-compression";
import { Upload, X, ImageIcon } from "lucide-react";

type ImageUploadProps = {
  currentImage?: string | null;
};

export default function ImageUpload({
  currentImage,
}: ImageUploadProps) {

  const [uploading, setUploading] = useState(false);
  const [image, setImage] = useState(currentImage || "");


  async function uploadImage(file: File) {

    setUploading(true);


    const formData = new FormData();

    formData.append("file", file);


    if (image) {
      formData.append("oldImage", image);
    }


    const res = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });


    const data = await res.json();


    if (data.url) {
      setImage(data.url);
    }


    setUploading(false);
  }



  async function handleFile(file?: File) {

    if (!file) return;


    const compressedFile =
      await imageCompression(file, {
        maxSizeMB: 1,
        maxWidthOrHeight: 1200,
      });


    uploadImage(compressedFile);

  }





  return (

<div className="space-y-4">


<label className="block text-sm font-semibold text-stone-800">
  Upload Image
</label>



{!image ? (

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


<div className="
mb-3
flex
h-12
w-12
items-center
justify-center
rounded-full
bg-white
shadow-sm
">

<Upload className="h-6 w-6 text-emerald-700"/>

</div>



<p className="text-sm font-semibold text-stone-700">
Click to upload image
</p>


<p className="mt-1 text-xs text-stone-500">
PNG, JPG up to 1MB
</p>



<input

type="file"

accept="image/*"

className="hidden"

onChange={(e)=>handleFile(e.target.files?.[0])}

/>


</label>


) : (


<div className="
overflow-hidden
rounded-xl
border
border-stone-200
bg-white
shadow-sm
">


<div className="relative">


<img

src={image}

alt="Preview"

className="
h-56
w-full
object-cover
"

/>



<button

type="button"

onClick={()=>setImage("")}

className="
absolute
right-3
top-3
flex
h-9
w-9
items-center
justify-center
rounded-full
bg-white
shadow
hover:bg-stone-100
"

>

<X className="h-5 w-5 text-stone-700"/>

</button>


</div>




<div className="
flex
items-center
justify-between
gap-3
p-4
">


<div className="flex items-center gap-2">

<ImageIcon className="h-4 w-4 text-emerald-700"/>

<p className="text-sm font-medium text-stone-700">
Image uploaded
</p>

</div>




<label
className="
cursor-pointer
rounded-lg
border
border-stone-300
px-3
py-2
text-xs
font-semibold
text-stone-700
hover:bg-stone-50
"
>

Change


<input

type="file"

accept="image/*"

className="hidden"

onChange={(e)=>handleFile(e.target.files?.[0])}

/>


</label>


</div>


</div>


)}




{uploading && (

<div className="
rounded-lg
bg-emerald-50
px-4
py-3
text-sm
font-medium
text-emerald-700
">

Uploading image...

</div>

)}




<input

type="hidden"

name="imageUrl"

value={image}

readOnly

/>


</div>

  );
}