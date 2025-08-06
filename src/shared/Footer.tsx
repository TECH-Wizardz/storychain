import { HeartOutlined, GithubOutlined, TwitterOutlined, LinkedinOutlined, MailOutlined } from "@ant-design/icons";

function Footer() {
  return (
    <footer className="relative mt-20 bg-gradient-to-r from-purple-900/20 via-blue-900/20 to-purple-900/20 backdrop-blur-md border-t border-white/10 dark:border-gray-700/10">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"></div>
      
      <div className="relative px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-xl font-bold text-gray-800 dark:text-white">StoryChain</span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              Discover, create, and share amazing stories. Connect with authors and readers from around the world.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 border border-white/20 dark:border-gray-700/20">
                <TwitterOutlined />
              </a>
              <a href="#" className="w-10 h-10 bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 border border-white/20 dark:border-gray-700/20">
                <GithubOutlined />
              </a>
              <a href="#" className="w-10 h-10 bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 border border-white/20 dark:border-gray-700/20">
                <LinkedinOutlined />
              </a>
              <a href="#" className="w-10 h-10 bg-white/20 dark:bg-gray-800/20 backdrop-blur-sm rounded-full flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 border border-white/20 dark:border-gray-700/20">
                <MailOutlined />
              </a>
            </div>
          </div>

          {/* Explore Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Explore</h3>
            <ul className="space-y-2">
              <li>
                <a href="/explore" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 text-sm">
                  Discover Stories
                </a>
              </li>
              <li>
                <a href="/categories" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 text-sm">
                  Categories
                </a>
              </li>
              <li>
                <a href="/trending" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 text-sm">
                  Trending
                </a>
              </li>
              <li>
                <a href="/authors" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 text-sm">
                  Top Authors
                </a>
              </li>
            </ul>
          </div>

          {/* Create Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Create</h3>
            <ul className="space-y-2">
              <li>
                <a href="/create" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 text-sm">
                  Write Story
                </a>
              </li>
              <li>
                <a href="/guidelines" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 text-sm">
                  Writing Guidelines
                </a>
              </li>
              <li>
                <a href="/templates" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 text-sm">
                  Story Templates
                </a>
              </li>
              <li>
                <a href="/contests" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 text-sm">
                  Writing Contests
                </a>
              </li>
            </ul>
          </div>

          {/* Support Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Support</h3>
            <ul className="space-y-2">
              <li>
                <a href="/help" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 text-sm">
                  Help Center
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 text-sm">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/privacy" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 text-sm">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200 text-sm">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-white/10 dark:border-gray-700/10">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
              <span>© 2024 StoryChain. Made with</span>
              <HeartOutlined className="text-red-500" />
              <span>for storytellers worldwide.</span>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <a href="/status" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200">
                Status
              </a>
              <a href="/changelog" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200">
                Changelog
              </a>
              <a href="/feedback" className="text-gray-600 dark:text-gray-300 hover:text-purple-500 dark:hover:text-purple-400 transition-colors duration-200">
                Feedback
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
