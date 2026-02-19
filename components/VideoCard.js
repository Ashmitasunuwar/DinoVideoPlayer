"use client";
import { useRouter } from "next/navigation";
export default function VideoCard({ videos }) {
    //console.log('videos', videos) //array of objects

    const router = useRouter();
    const renderedCard = videos.map(video => {
        return (<div className="flex-shrink-0 w-full md:w-64 bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer overflow-hidden" onClick={() => router.push(`/video/${video.slug}`)} key={video.slug}>
            <div className="relative">
                <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-full h-48 object-cover"
                />

                {/* Duration */}
                <span className="absolute bottom-2 right-2 bg-black text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                </span>
            </div>
            <div className="p-3">
                <span className="inline-block bg-gray-200 text-xs px-2 py-1 rounded mb-2">
                    {video.categoryName}
                </span>

                <h3 className="font-semibold text-sm line-clamp-2">
                    {video.title}
                </h3>
            </div>



        </div >)
    })

    return (
        <div className="flex flex-col md:flex-row md:space-x-4 gap-4 overflow-x-auto">
            {renderedCard}</div>
    )
}

