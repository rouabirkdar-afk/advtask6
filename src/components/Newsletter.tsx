interface NewsletterProps {
    isDarkMode: boolean;
}

export const Newsletter = ({ isDarkMode }: NewsletterProps) => {
    return (
        <section className="mt-20 mb-10">
            <div className={`p-8 md:p-12 rounded-2xl transition-colors duration-300 ${
                isDarkMode ? 'bg-[#0F1530] border border-gray-800' : 'bg-white border border-gray-200'
            }`}>
                <div className="max-w-3xl mx-auto text-center flex flex-col gap-4">
                    <p className="text-md font-bold text-purple-700 dark:text-purple-400 uppercase tracking-wider"> New letters</p>
                    <h2 className={`text-3xl md:text-4xl font-black tracking-tight ${
                        isDarkMode ? 'text-white' : 'text-[#1A2434]'}`}>Stories and interviews</h2>
                    <p className={`text-base md:text-lg max-w-xl mx-auto leading-relaxed ${
                        isDarkMode ? 'text-gray-400' : 'text-[#2D3748]'
                    }`}>
                        Subscribe to learn about new product features, the latest in technology, solutions, and updates.
                    </p>
                    <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto w-full">
                        <div className="flex-1">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                required
                                className={`w-full px-4 py-3 rounded-xl text-sm font-medium border outline-none transition-all ${
                                    isDarkMode 
                                    ? 'bg-[#090D1F] border-gray-700 text-white placeholder-gray-500 focus:border-purple-500' 
                                    : 'bg-white border-gray-350 text-[#1A2434] placeholder-gray-400 focus:border-purple-600'
                                }`}
                            />
                        </div>
                        <button type="submit" className="px-6 py-3 rounded-xl text-sm font-semibold text-white bg-purple-700 hover:bg-purple-800 transition-colors shadow-sm whitespace-nowrap"> Subscribe</button>
                    </form>
                    <p className={`text-xs mt-2 ${isDarkMode ? 'text-gray-550' : 'text-gray-500'}`}> We care about your data in our <span className="underline cursor-pointer hover:text-purple-600">privacy policy</span>.</p>
                </div>
            </div>
        </section>
    );
};