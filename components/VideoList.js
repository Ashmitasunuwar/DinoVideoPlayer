import VideoCard from "./VideoCard"

export default function VideoList({ categories }) {
    if (!categories.length) {
        return <div>No vidoes available</div>
    }
    return (
        <div className="space-y-12">
            {
                categories.map((category) => {
                    //  console.log('contents', category.contents)
                    return (
                        <div key={category.slug}>
                            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-slate-700 mb-4">{category.name}</h2>
                            <div className="flex flex-col md:flex-row md:space-x-4 overflow-x-auto">
                                <VideoCard videos={category.contents} />
                            </div>
                        </div>
                    );
                }
                )
            }
        </div>
    )
}

