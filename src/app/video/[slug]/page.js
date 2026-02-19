
import data from '../../../../data/dataset.json'
import BackButton from '../../../../components/BackButton';

export default async function VideoPage({ params }) {
    const { slug } = await params;
    // console.log('slug in videopage', slug)
    const allVideos = data.categories.flatMap(cat =>
        cat.contents.map(video => ({
            ...video,
            categoryName: cat.name
        }))
    );

    const video = allVideos.find(video => video.slug === slug);
    if (!video) return <div>Video not found</div>;

    return (<div className="relative w-full aspect-video">
        <div className="absolute top left z-20 text-white font-bold text-3xl">
            <BackButton />
        </div>
        <div className="w-full aspect-video">
            <iframe
                src={`${video.mediaUrl}?autoplay=1&mute=1&playsinline=1`}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen

            />
        </div>

        <h1 className="text-xl md:text-2xl font-bold mt-1">
            {video.title}
        </h1>
    </div>
    );

}
