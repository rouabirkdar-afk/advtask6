import { Newsletter } from '../../components/Newsletter'
import { useOutletContext } from 'react-router-dom';
import type { Post } from '../../data/Post';
import { useSelector } from 'react-redux';
import { BlogCard } from '../../components/Card';

const Newsitter = () => {
    const isDarkMode = useOutletContext<boolean>();
    const allPosts = useSelector((state: { blog: { posts: Post[] } }) => state.blog.posts);
    const newsletterPosts = allPosts.slice(0, 3); 
    return (
        <div>
            <div className={`w-full min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#090D1F] text-white' : 'bg-white text-[#1A2434]'}`}>
                <div className="container mx-auto px-4 py-12 max-w-7xl">
                    <Newsletter isDarkMode={isDarkMode} />

                    <section className="mt-16 pt-12">
                        <h2 className="text-xl font-semibold mb-8">All blog posts</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                            {newsletterPosts.map((post, index) => (
                                <div
                                    key={post.id}
                                    className={`w-full ${index === 2
                                            ? 'md:col-span-2 lg:col-span-1'
                                            : ''
                                        }`}
                                >
                                    <BlogCard
                                        post={post}
                                        isDarkMode={isDarkMode}
                                        variant="vertical"
                                    />
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default Newsitter
