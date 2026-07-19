import { useParams, Link, useOutletContext } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Newsletter } from '../../components/Newsletter';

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
    sections?: PostSection[];
}

export const BlogPost = () => {
    const isDarkMode = useOutletContext<boolean>();
    const { id } = useParams<{ id: string }>();
    
    const posts = useSelector((state: {
        blog: { posts: Post[] }
    }) => state.blog.posts);
    
    const currentPost = posts.find(p => p.id === Number(id));

    if (!currentPost) {
        return <div className="text-center py-20 text-xl font-bold">Post not found!</div>;
    }

    const primaryTag = currentPost.tags?.[0];
    const suggestedPosts = posts.filter(p =>
        p.id !== currentPost.id &&
        p.tags?.includes(primaryTag || "")
    ).slice(0, 3);

    return (
        <div className={`w-full min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-[#090D1F] text-white' : 'bg-white text-[#0f1111]'}`}>
            <div className="container mx-auto px-4 py-12 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
                    <aside className="lg:col-span-4 order-last lg:order-first border-t lg:border-t-0 pt-8 lg:pt-0 border-gray-200 dark:border-gray-800">
                        <h2 className="text-lg font-bold mb-6 text-purple-700 dark:text-purple-400">
                            Related in ({primaryTag || "General"})
                        </h2>
                        <div className="flex flex-col gap-8">
                            {suggestedPosts.map(post => (
                                <div key={post.id} className="flex flex-col gap-3 group">
                                    <img src={post.image} alt="" className="w-full h-40 object-cover rounded-xl bg-gray-100 dark:bg-gray-800" />
                                    <div>
                                        <p className="text-xs text-purple-700 dark:text-purple-400 font-bold mb-1">{post.author} , {post.date}</p>
                                        <Link to={`/blog/${post.id}`} className={`font-bold text-md hover:underline line-clamp-2 ${isDarkMode ? 'text-white' : 'text-[#1A2434]'}`}>
                                            {post.title}
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </aside>

                    <article className="lg:col-span-8 flex flex-col gap-6">

                        <div className="flex flex-col gap-3">
                            <p className="text-sm font-bold text-purple-700 dark:text-purple-400">
                                {currentPost.author} , {currentPost.date}
                            </p>
                            <h1 className={`text-3xl md:text-5xl font-black leading-tight ${isDarkMode ? 'text-white' : 'text-[#2b2e35]'}`}>
                                {currentPost.title}
                            </h1>
                        </div>
                        
                        <div className="overflow-hidden rounded-2xl my-2 shadow-sm bg-gray-100 dark:bg-gray-800">
                            <img src={currentPost.image} alt="" className="w-full h-64 md:h-96 object-cover" />
                        </div>

                        <p className={`font-bold text-xl leading-relaxed mb-6 ${isDarkMode ? 'text-gray-300' : 'text-[#444647a4]'}`}>
                            {currentPost.description}
                        </p>
                        <div className="flex flex-col gap-12">
                            {currentPost.sections && currentPost.sections.length > 0 ? (
                                currentPost.sections.map((section, index) => (
                                    <div key={index} className="flex flex-col gap-5 pb-10">

                                        {section.heading && (
                                            <h2 className={`text-2xl md:text-3xl font-black mt-2 ${isDarkMode ? 'text-white' : 'text-[#1b1d1fef]'}`}>
                                                {section.heading}
                                            </h2>
                                        )}
                                        {section.sectionImage && (
                                            <div className="overflow-hidden rounded-xl my-2 shadow-sm bg-gray-100 dark:bg-gray-800">
                                                <img
                                                    src={section.sectionImage}
                                                    alt=""
                                                    className="w-full h-80 object-cover transition-transform duration-300 hover:scale-[1.01]"
                                                />
                                            </div>
                                        )}
                                        
                                        <p className={`text-base md:text-lg leading-relaxed text-justify font-medium ${isDarkMode ? 'text-gray-300' : 'text-[#434a55]'}`}>
                                            {section.sectionContent}
                                        </p>
                                    </div>
                                ))
                            ) : (

                                <p className={`text-base md:text-lg leading-relaxed text-justify font-medium ${isDarkMode ? 'text-gray-300' : 'text-[#434a55]'}`}>
                                    {currentPost.description}
                                </p>
                            )}
                        </div>
                    </article>
                </div>
                <Newsletter isDarkMode={isDarkMode} />
            </div>
        </div>
    );
};