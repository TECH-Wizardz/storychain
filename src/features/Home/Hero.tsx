function Hero() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
            <div className="max-w-4xl mx-auto px-6 text-center">
                {/* Main Headline */}
                <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent">
                    Own Your Stories. Earn as You Write.
                </h1>
                
                {/* Subheadline */}
                <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
                    A decentralized reading & writing platform where creators own their content and earn through community engagement.
                </p>
                
                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-lg text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                        Connect
                    </button>
                    <button className="px-8 py-4 border-2 border-white/30 hover:border-white/50 text-white font-semibold rounded-lg text-lg transition-all duration-300 transform hover:scale-105 backdrop-blur-sm">
                        Explore Stories
                    </button>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-blue-500/20 rounded-full blur-3xl"></div>
            </div>
        </div>
    )
}

export default Hero;