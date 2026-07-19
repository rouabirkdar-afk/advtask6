import { useState, useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { BlogCard } from '../../components/Card';

interface PostSection {
    heading?: string;
    sectionImage?: string;
    sectionContent: string;
}
interface Post {
    id: number;
    author: string;
    date: string;
    title: string;
    description: string;
    tags: string[];
    image: string;
    sections: PostSection[];
}
const Home = () => {
    const isDarkMode = useOutletContext<boolean>();
    const [currentPage, setCurrentPage] = useState(1);
    const postsPerPage = 6;

    const allPosts = useSelector((state: { blog: { posts: Post[] } }) => state.blog.posts);
    const recentPosts = useMemo(() => allPosts.slice(0, 4), [allPosts]);
    const remainingPosts = useMemo(() => allPosts.slice(4), [allPosts]);
    const totalPages = Math.ceil(remainingPosts.length / postsPerPage);

    const currentGridPosts = useMemo(() => {
        const indexOfLastPost = currentPage * postsPerPage;
        const indexOfFirstPost = indexOfLastPost - postsPerPage;
        return remainingPosts.slice(indexOfFirstPost, indexOfLastPost);
    }, [currentPage, remainingPosts]);

    return (
        <div className={`w-full transition-colors duration-300 ${isDarkMode ? 'bg-[#090D1F] text-white' : 'bg-white text-[#1A2434]'}`}>
            <main className="container mx-auto px-4 py-8 max-w-7xl">
                <section className="mb-14">
                    <hr className={isDarkMode ? 'border-gray-800' : 'border-gray-200'} />
                    <h1 className="font-bold text-center tracking-tight uppercase leading-none py-6 text-[12vw] sm:text-[13vw] md:text-[13.5vw]">THE BLOG</h1>
                    <hr className={isDarkMode ? 'border-gray-800' : 'border-gray-200'} />
                </section>
                <section className="mb-16">
                    <h2 className="text-xl font-semibold mb-6">Recent blog posts</h2>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {recentPosts[0] && <BlogCard post={recentPosts[0]} isDarkMode={isDarkMode} variant="vertical" />}
                        <div className="flex flex-col gap-8">
                            {recentPosts[1] && <BlogCard post={recentPosts[1]} isDarkMode={isDarkMode} variant="horizontal" />}
                            {recentPosts[2] && <BlogCard post={recentPosts[2]} isDarkMode={isDarkMode} variant="horizontal" />}
                        </div>
                    </div>
                    <div className="mt-12">
                        {recentPosts[3] && <BlogCard post={recentPosts[3]} isDarkMode={isDarkMode} variant="horizontal" isLarge={true} />}
                    </div>
                </section>

                <section className="mb-12 border-t pt-12 border-gray-200 dark:border-gray-800">
                    <h2 className="text-xl font-semibold mb-8">All blog posts</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                        {currentGridPosts.map((post) => (
                            <BlogCard key={post.id} post={post} isDarkMode={isDarkMode} variant="vertical" />
                        ))}
                    </div>
                </section>

                {totalPages > 1 && (
                    <footer className="flex justify-between items-center pt-5 border-t border-gray-200 dark:border-gray-800 mt-16 text-sm">
                        <button 
                            onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} 
                            disabled={currentPage === 1} 
                            className={`flex items-center gap-2 font-medium py-2 px-3 rounded-lg border transition-colors ${
                                currentPage === 1 
                                ? 'text-gray-300 border-gray-100 dark:text-gray-600 dark:border-gray-850 cursor-not-allowed' 
                                : 'text-gray-700 border-gray-200 bg-white hover:bg-gray-50 dark:bg-[#090D1F] dark:text-gray-300 dark:border-gray-800 dark:hover:bg-gray-800'
                            }`}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                            </svg>
                            Previous
                        </button>

                        <div className="flex items-center gap-1">
                            {Array.from({ length: totalPages }, (_, idx) => (
                                <button 
                                    key={idx + 1} 
                                    onClick={() => setCurrentPage(idx + 1)} 
                                    className={`w-9 h-9 flex items-center justify-center rounded-lg font-medium transition-all ${
                                        currentPage === idx + 1 
                                        ? 'bg-purple-50 text-purple-700 font-semibold dark:bg-purple-950/50 dark:text-purple-300' 
                                        : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800'
                                    }`}
                                >
                                    {idx + 1}
                                </button>
                            ))}
                        </div>

                        <button 
                            onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} 
                            disabled={currentPage === totalPages} 
                            className={`flex items-center gap-2 font-medium py-2 px-3 rounded-lg border transition-colors ${
                                currentPage === totalPages 
                                ? 'text-gray-300 border-gray-100 dark:text-gray-600 dark:border-gray-850 cursor-not-allowed' 
                                : 'text-gray-700 border-gray-200 bg-white hover:bg-gray-50 dark:bg-[#090D1F] dark:text-gray-300 dark:border-gray-800 dark:hover:bg-gray-800'
                            }`}
                        >
                            Next
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                        </button>
                    </footer>
                )}

            </main>
        </div>
    );
};

export default Home;