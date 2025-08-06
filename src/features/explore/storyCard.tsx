import { StarFilled, StarOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

function StoryCard() {


    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/story');
    }

    return (
        <div onClick={handleClick} className="cursor-pointer group relative overflow-hidden rounded-2xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-md backdrop-saturate-150 border border-white/20 dark:border-gray-700/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105">
        <div className="relative">
            {/* Image with gradient overlay */}
            <div className="relative overflow-hidden">
                <img 
                    src="https://img.wattpad.com/cover/154956639-256-k156978.jpg"  
                    className="w-full h-[280px] object-cover transition-transform duration-500 group-hover:scale-110" 
                    alt="Story"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Floating category badge */}
                <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-purple-500/90 backdrop-blur-sm text-white text-xs font-medium rounded-full shadow-lg">
                        Romance
                    </span>
                </div>
                
                {/* Rating overlay */}
                <div className="absolute top-3 right-3 flex items-center bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full">
                    <StarFilled className="text-yellow-400 text-xs" />
                    <span className="text-white text-xs ml-1 font-medium">4.0</span>
                </div>
            </div>
            
            {/* Content */}
            <div className="p-5">
                <h2 className="text-lg font-bold mb-2 text-gray-800 dark:text-white line-clamp-2">The Class Prince</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">I.J. HIDEE</p>
                
                {/* Rating Stars */}
                <div className="flex items-center mb-4">
                    <div className="flex">
                        <StarFilled className="text-yellow-400 text-sm" />
                        <StarFilled className="text-yellow-400 text-sm" />
                        <StarFilled className="text-yellow-400 text-sm" />
                        <StarFilled className="text-yellow-400 text-sm" />
                        <StarOutlined className="text-yellow-400 text-sm" />
                    </div>
                    <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">(4.0)</span>
                </div>
                
                {/* Category Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-purple-100/80 dark:bg-purple-900/80 text-purple-700 dark:text-purple-300 text-xs font-medium rounded-full backdrop-blur-sm border border-purple-200/50 dark:border-purple-700/50">
                        Romance
                    </span>
                    <span className="px-3 py-1 bg-blue-100/80 dark:bg-blue-900/80 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-full backdrop-blur-sm border border-blue-200/50 dark:border-blue-700/50">
                        Fantasy
                    </span>
                </div>
                
                {/* Engagement Metrics */}
                <div className="flex justify-between items-center pt-3 border-t border-gray-200/50 dark:border-gray-700/50">
                    <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                        <span className="mr-1">📖</span>
                        <span>1.2k reads</span>
                    </div>
                    <div className="flex items-center text-xs text-gray-600 dark:text-gray-400">
                        <span className="mr-1">❤️</span>
                        <span>234 likes</span>
                    </div>
                </div>
            </div>
        </div>
        
        {/* Hover effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
     </div>
    )
}

export default StoryCard;