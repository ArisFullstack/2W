"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { CloudUpload, XIcon } from "lucide-react";
import Image from "next/image";

export default function FileUpload({
  onUploadSuccess,
  folder,
  initialSrc,
}: {
  onUploadSuccess: (src: string) => void;
  folder?: string;
  initialSrc?: string; // Thêm prop này
}) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(initialSrc || null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (initialSrc) {
      setPreviewUrl(initialSrc);
    }
  }, [initialSrc]);

  const handleThumbnailClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    const formData = new FormData();
    formData.append("files", file);
    formData.append("type", "courses");
    if (folder) {
      formData.append("folder", folder);
    }

    try {
      const res = await fetch("/api/uploads", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.files?.length > 0) {
        const imageUrl = data.files[0].src;
        onUploadSuccess(imageUrl);
      } else {
        console.error("Upload failed:", data);
      }
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  const handleRemove = () => {
    setPreviewUrl(null);
    onUploadSuccess("");
  };

  return (
    <div className='flex justify-center'>
      <div className='relative inline-flex'>
        <Button
          type='button'
          variant='outline'
          className='relative size-28 overflow-hidden'
          onClick={handleThumbnailClick}
          aria-label={previewUrl ? "Change image" : "Upload image"}
        >
          {previewUrl ? (
            <Image
              className='h-full w-full object-cover'
              src={previewUrl}
              alt='Preview'
              width={112}
              height={112}
            />
          ) : (
            <CloudUpload className='opacity-60 size-6' />
          )}
        </Button>
        {previewUrl && (
          <Button
            onClick={handleRemove}
            size='icon'
            variant='destructive'
            className='border-background absolute -top-2 -right-2 size-6 rounded-full border-2'
            aria-label='Remove image'
          >
            <XIcon size={16} />
          </Button>
        )}
        <input
          type='file'
          ref={fileInputRef}
          onChange={handleFileChange}
          className='hidden'
          accept='image/*'
        />
      </div>
    </div>
  );
}
