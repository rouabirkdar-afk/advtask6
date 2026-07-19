import { Link } from 'react-router-dom';

interface Post {
    id: number;
    author: string;
    date: string;
    title: string;
    description: string;
    tags: string[];
    image: string;
}

interface BlogCardProps {
    post: Post;
    isDarkMode: boolean;
    variant?: 'vertical' | 'horizontal';
    isLarge?: boolean;
}
const getTagStyles = (tag: string) => {
    if (!tag) return 'bg-gray-50 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    switch (tag.toLowerCase()) {
        case 'design': return 'bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300';
        case 'research': return 'bg-pink-50 text-pink-700 dark:bg-pink-950/40 dark:text-pink-300';
        case 'presentation': return 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300';
        case 'interface': return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300';
        case 'software engineering': return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300';
        case 'artificial intelligence': return 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300';
        case 'cloud computing': return 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300';
        case 'fashion': return 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300';
        case 'style': return 'bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-950/40 dark:text-fuchsia-300';
        case 'urban': return 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300';
        case 'health': return 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300';
        case 'nutrition': return 'bg-lime-50 text-lime-700 dark:bg-lime-950/40 dark:text-lime-300';
        case 'fitness': return 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300';
        case 'beauty': return 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300';
        case 'skincare': return 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300';
        case 'productivity': return 'bg-orange-50 text-orange-700 dark:bg-orange-950/40 dark:text-orange-300';
        default: return 'bg-gray-50 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
};

const ArrowIcon = () => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        fill="none" 
        viewBox="0 0 24 24" 
        strokeWidth={2} 
        stroke="currentColor" 
        className="w-5 h-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 inline-block"
    >
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
    </svg>
);

export const BlogCard = ({ post, isDarkMode, variant = 'vertical', isLarge = false }: BlogCardProps) => {
    
    if (!post || !post.image) {
        return null; 
    }

    const textTitle = isDarkMode ? 'text-white font-semibold' : 'text-[#1A2434] font-bold';
    const textDesc = isDarkMode ? 'text-gray-400' : 'text-gray-600';

    if (variant === 'horizontal') {
        return (
            <div className={`flex flex-col gap-5 items-start group ${isLarge ? 'lg:flex-row lg:gap-8 lg:items-center w-full' : 'sm:flex-row'}`}>
                <img 
                    src={post.image} 
                    alt="" 
                    className={`w-full object-cover rounded-xl shrink-0 bg-gray-100 dark:bg-gray-800 ${
                        isLarge ? 'lg:w-1/2 h-64 md:h-80' : 'sm:w-48 h-48'
                    }`} 
                />
                <div className="flex-1 w-full">
                    <p className="text-xs font-semibold text-[#6941C6] mb-2">{post.author} • {post.date}</p>
                    
                    <Link to={`/blog/${post.id}`} className="block group/title">
                        <h3 className={`mb-2 cursor-pointer flex items-start justify-between gap-2 transition-colors ${isLarge ? 'text-2xl' : 'text-lg'} ${textTitle} ${isDarkMode ? 'group-hover/title:text-purple-400' : 'group-hover/title:text-purple-600'}`}>
                            <span className="hover:underline">{post.title}</span>
                            <ArrowIcon />
                        </h3>
                    </Link>

                    <p className={`text-sm leading-relaxed mb-3 ${isLarge ? 'text-base' : 'line-clamp-3'} ${textDesc}`}>
                        {post.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {post.tags?.map(tag => (
                            <span key={tag} className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${getTagStyles(tag)}`}>
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4 group w-full">
            <div className="overflow-hidden rounded-xl bg-gray-100 dark:bg-gray-800">
                <img 
                    src={post.image} 
                    alt="" 
                    className="w-full h-56 md:h-64 object-cover transition-transform duration-300 group-hover:scale-103" 
                />
            </div>
            <div className="flex flex-col flex-1 justify-between">
                <div>
                    <p className="text-xs font-semibold text-[#6941C6] mb-2">{post.author} • {post.date}</p>
                    
                    <Link to={`/blog/${post.id}`} className="block group/title">
                        <h3 className={`text-lg mb-2 flex items-start justify-between gap-2 transition-colors ${textTitle} ${isDarkMode ? 'group-hover/title:text-purple-400' : 'group-hover/title:text-purple-600'}`}>
                            <span className="hover:underline">{post.title}</span>
                            <ArrowIcon />
                        </h3>
                    </Link>

                    <p className={`text-sm leading-relaxed mb-4 line-clamp-3 ${textDesc}`}>{post.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                    {post.tags?.map(tag => (
                        <span key={tag} className={`px-2.5 py-0.5 text-xs font-medium rounded-full ${getTagStyles(tag)}`}>
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};