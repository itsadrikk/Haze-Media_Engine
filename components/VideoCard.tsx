import React, {useState, useEffect, useCallback} from 'react'
import {getCldImageUrl, getCldVideoUrl} from "next-cloudinary"
import { Download, Clock, FileDown, FileUp, Trash2 } from "lucide-react";
import dayjs from 'dayjs';
import realtiveTime from "dayjs/plugin/relativeTime"
import {filesize} from "filesize"
import { Video } from '@/types';

dayjs.extend(realtiveTime)

interface VideoCardProps {
    video: Video;
    onDownload: (url: string, title: string) => void;
    onDelete: (id: string) => void;
}

const  VideoCard: React.FC<VideoCardProps> = ({video, onDownload, onDelete}) => {
    const [isHovered, setIsHovered] = useState(false)
    const [previewError, setPreviewError] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)

    const getThumbnailUrl = useCallback((publicId: string) => {
        return getCldImageUrl({
            src: publicId,
            width: 400,
            height: 225,
            crop: "fill",
            gravity: "auto",
            format: "jpg",
            quality: "auto",
            assetType: "video"
        })
    }, [])

    const getFullVideoUrl = useCallback((publicId: string) => {
        return getCldVideoUrl({
            src: publicId,
            width: 1920,
            height: 1080,

        })
    }, [])

    const getPreviewVideoUrl = useCallback((publicId: string) => {
        return getCldVideoUrl({
            src: publicId,
            width: 400,
            height: 225,
            rawTransformations: ["e_preview:duration_15:max_seg_9:min_seg_dur_1"]

        })
    }, [])

    const formatSize = useCallback((size: number) => {
        return filesize(size)
    }, [])

    const formatDuration = useCallback((seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.round(seconds % 60);
        return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
      }, []);

      const compressionPercentage = Math.round(
        (1 - Number(video.compressedSize) / Number(video.originalSize)) * 100
      );

      useEffect(() => {
        setPreviewError(false);
      }, [isHovered]);

      const handlePreviewError = () => {
        setPreviewError(true);
      };

      const handleDeleteConfirm = async () => {
        setIsDeleting(true)
        try {
            await onDelete(video.id)
            setShowDeleteModal(false)
        } catch (error) {
            console.error("Failed to delete video", error)
        } finally {
            setIsDeleting(false)
        }
      }

      return (
        <>
          <div
            className="card bg-base-200 shadow-xl hover:shadow-2xl transition-all duration-300 border border-base-300"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <figure className="aspect-video relative">
              {isHovered ? (
                previewError ? (
                  <div className="w-full h-full flex items-center justify-center bg-base-300">
                    <p className="text-error">Preview not available</p>
                  </div>
                ) : (
                  <video
                    src={getPreviewVideoUrl(video.publicId)}
                    autoPlay
                    muted
                    loop
                    className="w-full h-full object-cover"
                    onError={handlePreviewError}
                  />
                )
              ) : (
                <img
                  src={getThumbnailUrl(video.publicId)}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute bottom-2 right-2 bg-base-100/80 backdrop-blur-md px-2.5 py-1 rounded-lg text-xs font-medium flex items-center shadow-md">
                <Clock size={14} className="mr-1" />
                {formatDuration(video.duration)}
              </div>
            </figure>
            <div className="card-body p-5">
              <h2 className="card-title text-base font-bold text-base-content">{video.title}</h2>
              <p className="text-xs text-base-content/70 mb-3 line-clamp-2">
                {video.description}
              </p>
              <p className="text-xs text-base-content/50 mb-4">
                Uploaded {dayjs(video.createdAt).fromNow()}
              </p>
              <div className="grid grid-cols-2 gap-4 text-xs bg-base-100/50 p-3 rounded-xl border border-base-300">
                <div className="flex items-center">
                  <FileUp size={16} className="mr-2 text-base-content/70" />
                  <div>
                    <div className="font-semibold text-base-content/80">Original</div>
                    <div className="text-base-content/60">{formatSize(Number(video.originalSize))}</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <FileDown size={16} className="mr-2 text-base-content/70" />
                  <div>
                    <div className="font-semibold text-base-content/80">Compressed</div>
                    <div className="text-base-content/60">{formatSize(Number(video.compressedSize))}</div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center mt-4 pt-2 border-t border-base-300">
                <div className="text-xs font-semibold text-base-content/70">
                  Compression:{" "}
                  <span className="text-base-content font-bold">{compressionPercentage}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="btn bg-base-300 text-base-content hover:bg-base-300/80 border border-base-300 btn-sm"
                    onClick={() =>
                      onDownload(getFullVideoUrl(video.publicId), video.title)
                    }
                    title="Download video"
                  >
                    <Download size={14} />
                  </button>
                  <button
                    className="btn bg-error/10 hover:bg-error/20 text-error border border-error/20 btn-sm"
                    onClick={() => setShowDeleteModal(true)}
                    title="Delete video"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Delete Confirmation Modal */}
          {showDeleteModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <div className="bg-base-100 border border-base-300 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
                <h3 className="text-lg font-bold text-base-content">Delete Video</h3>
                <p className="text-sm text-base-content/70">
                  Are you sure you want to delete <strong className="text-base-content">&ldquo;{video.title}&rdquo;</strong>? This action cannot be undone and will remove the video completely.
                </p>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => setShowDeleteModal(false)}
                    disabled={isDeleting}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-error btn-sm text-white"
                    onClick={handleDeleteConfirm}
                    disabled={isDeleting}
                  >
                    {isDeleting ? "Deleting..." : "Delete Permanently"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      );
}

export default VideoCard
