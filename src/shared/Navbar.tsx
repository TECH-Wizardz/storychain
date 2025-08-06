import { SearchOutlined } from "@ant-design/icons";

function Navbar() {
  return (
    <nav className="px-12 border-b border-gray-200/20 dark:border-gray-700/20 dark:bg-gray-900/80 bg-white/80 backdrop-blur-md backdrop-saturate-150">
      <div className="flex items-center justify-between h-16">
        <div className="text-purple-500 text-xl font-bold dark:text-purple-400">StoryChain</div>
      
        <div className="flex items-center space-x-6">
          <div className="relative">
            <SearchOutlined className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 z-10" />
            <input
              type="text"
              placeholder="Search stories, authors, or topics..."
              className="w-[500px] pl-10 pr-4 py-2 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm border border-gray-200/30 dark:border-gray-600/30 rounded-full text-gray-700 dark:text-gray-300 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-200"
            />
          </div>
        </div>
      
        <div className="space-x-4">
          <a href="/" className="text-gray-700 hover:text-purple-500 dark:text-gray-300 dark:hover:text-purple-400">Home</a>
          <a href="/explore" className="text-gray-700 hover:text-purple-500 dark:text-gray-300 dark:hover:text-purple-400">Explore</a>
          <a href="/dashboard" className="text-gray-700 hover:text-purple-500 dark:text-gray-300 dark:hover:text-purple-400">Dashboard</a>
          <a href="/connect" className="text-white font-bold bg-purple-500 py-2 px-6 rounded-3xl dark:bg-purple-600 dark:hover:bg-purple-700"> Connect</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;