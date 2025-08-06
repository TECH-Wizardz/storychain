import StoryCard from "./storyCard";


function ExplorePage() {
    return (
        <div className="px-36 py-8 dark:bg-gray-900 dark:text-white min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
            <h1 className="text-3xl font-bold mb-8 text-gray-800 dark:text-white">Explore Stories</h1>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-6"> 
         {/* Story Card */}
         <StoryCard />
         <StoryCard />
         <StoryCard />
         <StoryCard />
         <StoryCard />

         <StoryCard />
         <StoryCard />
         <StoryCard />

         <StoryCard />
         <StoryCard />
          <StoryCard />
          <StoryCard />
          <StoryCard />
          <StoryCard />
         </div>
     

        </div>
    )
}

export default ExplorePage;