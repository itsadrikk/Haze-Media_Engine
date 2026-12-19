"use client"
import React, {useState, useEffect, useCallback} from 'react'
import axios from 'axios'
import VideoCard from '@/components/VideoCard'
import { Video } from '@/types'
import { Search, Video as VideoIcon, Film } from 'lucide-react'
import Link from 'next/link'

function Home() {
    const [videos, setVideos] = useState<Video[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [searchQuery, setSearchQuery] = useState("")

    const fetchVideos = useCallback(async () => {
        try {
            const response = await axios.get("/api/videos")
            if(Array.isArray(response.data)) {
                setVideos(response.data)
            } else {
                throw new Error("Unexpected response format");
            }
        } catch (error) {
            console.log(error);
            setError("Failed to fetch videos")
        } finally {
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        fetchVideos()
    }, [fetchVideos])

    const handleDownload = useCallback((url: string, title: string) => {
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `${title}.mp4`);
        link.setAttribute("target", "_blank");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [])

    const handleDelete = useCallback(async (id: string) => {
        try {
            await axios.delete(`/api/videos/${id}`);
            setVideos((prevVideos) => prevVideos.filter((video) => video.id !== id));
        } catch (error) {
            console.error("Failed to delete video:", error);
            alert("Failed to delete video. Please try again.");
        }
    }, [])

    const filteredVideos = videos.filter(video => 
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.description?.toLowerCase().includes(searchQuery.toLowerCase())
    )

    if(loading){
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
                <span className="loading loading-spinner loading-lg text-zinc-100"></span>
                <p className="text-zinc-400 font-medium">Loading your video library...</p>
            </div>
        )
    }

    return (
        <div className="space-y-8">
            {/* Header & Search */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-base-200/60 p-6 rounded-2xl shadow-sm border border-base-300">
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-2 text-base-content">
                        <Film className="text-base-content/80" size={24} />
                        Video Library
                    </h1>
                    <p className="text-sm text-base-content/70">
                        Manage, preview, and download your optimized Cloudinary videos.
                    </p>
                </div>
                <div className="relative w-full md:w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50" size={18} />
                    <input
                        type="text"
                        placeholder="Search videos..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="input input-bordered w-full pl-10 bg-base-100 border-base-300 text-base-content placeholder:text-base-content/40"
                    />
                </div>
            </div>

            {error && (
                <div className="alert alert-error shadow-lg bg-base-200 text-base-content border border-base-300">
                    <span>{error}</span>
                </div>
            )}

            {filteredVideos.length === 0 ? (
                <div className="text-center py-20 bg-base-200/40 rounded-3xl border border-dashed border-base-300 p-8 space-y-4">
                    <div className="w-16 h-16 bg-base-200 text-base-content rounded-2xl flex items-center justify-center mx-auto border border-base-300">
                        <VideoIcon size={32} />
                    </div>
                    <div className="space-y-1 max-w-sm mx-auto">
                        <h3 className="font-bold text-lg text-base-content">No videos found</h3>
                        <p className="text-sm text-base-content/70">
                            {searchQuery ? "Try adjusting your search query." : "Upload your first video to start compressing and sharing with Haze."}
                        </p>
                    </div>
                    {!searchQuery && (
                        <Link href="/video-upload" className="btn bg-base-300 text-base-content hover:bg-base-300/80 border border-base-300 shadow-lg gap-2 font-medium">
                            <VideoIcon size={18} />
                            Upload Video Now
                        </Link>
                    )}
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredVideos.map((video) => (
                        <VideoCard
                            key={video.id}
                            video={video}
                            onDownload={handleDownload}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}
        </div>
      );
}

export default Home

