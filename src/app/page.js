import Image from "next/image";
import data from '../../data/dataset.json'
import VideoList from "../../components/VideoList";
export default function Home() {
  // console.log('data', data.categories) //array of objects
  const categories = data.categories;
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8" >
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-left mb-6 text-violet-600">VideoPlayerApp</h1>
      <VideoList categories={categories} />
    </div>

  );
}
