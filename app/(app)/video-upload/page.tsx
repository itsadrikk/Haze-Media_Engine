"use client"
import React, {useState} from 'react'
import { useRouter } from 'next/navigation'
import { filesize } from 'filesize'
import { Video, Sliders, CheckCircle2 } from 'lucide-react'

function VideoUpload() {
    const [file, setFile] = useState<File | null>(null)
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [compressionPreset, setCompressionPreset] = useState("auto")
    const [isUploading, setIsUploading] = useState(false)
    const [uploadError, setUploadError] = useState<string | null>(null)

    const [isDragging, setIsDragging] = useState(false)
    const router = useRouter()
    
    const MAX_FILE_SIZE = 70 * 1024 * 1024

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragging(false)
        const droppedFile = e.dataTransfer.files?.[0]
        if (droppedFile) {
            setFile(droppedFile)
        }
    }

    const getEstimatedSize = () => {
        if (!file) return 0
        let factor = 0.65
        if (compressionPreset === "high") factor = 0.85
        if (compressionPreset === "low") factor = 0.35
        return Math.round(file.size * factor)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setUploadError(null)
        if (!file) return;

        if (file.size > MAX_FILE_SIZE) {
        setUploadError("File size too large. Max size is 70 MB.")
        return
}

        setIsUploading(true)
        const formData = new FormData();
        formData.append("file", file);
        formData.append("title", title);
        formData.append("description", description);
        formData.append("originalSize", file.size.toString());
        formData.append("compressionPreset", compressionPreset);

        try {
            const response = await fetch("/api/video-upload", {
                method: "POST",
                body: formData
            });

            if (!response.ok) {
                const data = await response.json();
                throw new Error(data.error || "Upload failed. Please try again.");
            }

            const data = await response.json();
            console.log("Upload successful:", data);
            setTitle("");
            setDescription("");
            setFile(null);
            setCompressionPreset("auto");
            router.push("/home");
        } catch (error) {
            console.log(error);
            const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
            setUploadError(message);
        } finally {
            setIsUploading(false);
        }

    
  }

    return (
        <div className="max-w-2xl mx-auto p-6 bg-base-200/60 rounded-3xl border border-base-300 shadow-xl">
          <h1 className="text-2xl font-bold mb-6 text-base-content">Upload Video</h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="label">
                <span className="label-text font-medium text-base-content/80">Title</span>
              </label>
              <input
                type="text"
                placeholder="Enter video title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input input-bordered w-full bg-base-100 border-base-300 text-base-content placeholder:text-base-content/40"
                required
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text font-medium text-base-content/80">Description</span>
              </label>
              <textarea
                placeholder="Enter video description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="textarea textarea-bordered w-full bg-base-100 border-base-300 text-base-content placeholder:text-base-content/40 h-28"
              />
            </div>
            <div>
              <label className="label">
                <span className="label-text font-medium text-base-content/80">Video File</span>
              </label>
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 cursor-pointer ${
                    isDragging ? 'border-base-content bg-base-200/80' : 'border-base-300 hover:border-base-content/50 bg-base-100/30'
                }`}
              >
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  className="hidden"
                  id="video-upload-input"
                />
                <label htmlFor="video-upload-input" className="cursor-pointer flex flex-col items-center gap-2">
                    <span className="font-semibold text-base-content">
                      {file ? file.name : "Click to browse or drag & drop your video here"}
                    </span>
                    <span className="text-xs text-base-content/50">Supports MP4, MOV, AVI, WEBM (Max 70 MB)</span>
                </label>
              </div>
            </div>
            {/* Compression Preset Selector */}
            <div className="space-y-3 bg-base-100/60 p-4 rounded-2xl border border-base-300">
              <label className="label flex items-center gap-2 pb-0">
                <Sliders size={16} className="text-base-content/70" />
                <span className="label-text font-semibold text-base-content">Compression Level & Tentative Size</span>
              </label>
              <div className="grid grid-cols-3 gap-3 pt-2">
                {[
                  { id: "high", name: "High Quality", desc: "~85% size" },
                  { id: "auto", name: "Balanced", desc: "~65% size" },
                  { id: "low", name: "Max Compression", desc: "~35% size" },
                ].map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setCompressionPreset(preset.id)}
                    className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between ${
                      compressionPreset === preset.id
                        ? 'border-base-content bg-base-content text-base-100 font-medium shadow-md'
                        : 'border-base-300 bg-base-100 hover:border-base-content/50 text-base-content/80'
                    }`}
                  >
                    <div className="text-sm font-bold flex items-center justify-between">
                        {preset.name}
                        {compressionPreset === preset.id && <CheckCircle2 size={14} />}
                    </div>
                    <div className="text-xs opacity-80 mt-1">{preset.desc}</div>
                  </button>
                ))}
              </div>

              {file && (
                <div className="pt-3 border-t border-base-300 flex justify-between items-center text-xs text-base-content/70">
                    <span>Original Size: <strong className="text-base-content">{filesize(file.size)}</strong></span>
                    <span>Tentative Compressed Size: <strong className="text-base-content">{filesize(getEstimatedSize())}</strong></span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="btn bg-base-300 text-base-content hover:bg-base-300/80 border border-base-300 w-full font-semibold shadow-lg py-3"
              disabled={isUploading}
            >
              {isUploading ? "Uploading & Optimizing..." : "Upload & Compress Video"}
            </button>
            {uploadError && (
              <p className="text-error text-sm">{uploadError}</p>
            )}
            </form>
        </div>
      );
}

export default VideoUpload
