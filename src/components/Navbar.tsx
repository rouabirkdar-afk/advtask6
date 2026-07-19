import { Link } from 'react-router-dom';

interface NavbarProps {
    isDarkMode: boolean;
    toggleDarkMode: () => void;
}

export const Navbar = ({ isDarkMode, toggleDarkMode }: NavbarProps) => {


    return (
        <nav className={`transition-colors duration-300 ${isDarkMode ? 'bg-[#090D1F]' : 'bg-white'}`}>
            <div className="container mx-auto px-4 sm:px-8 py-6 max-w-7xl">
                <div className="flex items-center justify-between">

                    <Link to="/" className={`text-xl font-semibold tracking-tight ${isDarkMode ? 'text-white' : 'text-[#1A2434]'}`}>
                        Your Name
                    </Link>
                    <div className="hidden md:flex items-center space-x-8">
                        {['Blog', 'Projects', 'About', 'Newsletter'].map((link) => (
                            <Link
                                key={link}
                                to={
                                    link === 'Blog'
                                        ? '/'
                                        : link === 'Newsletter'
                                            ? '/newsitter'
                                            : `#${link.toLowerCase()}`
                                }
                                className={`font-medium transition-colors hover:text-purple-500 ${isDarkMode ? 'text-white' : 'text-[#1A2434]'}`}
                            >
                                {link}
                            </Link>
                        ))}

                        <button
                            onClick={toggleDarkMode}
                            className="relative w-22 h-10 rounded-full bg-[#090D1F] border border-gray-700 px-2 flex items-center justify-between cursor-pointer select-none">
                            <span className={`z-10 transition-colors duration-300 ${isDarkMode ? 'text-gray-500' : 'text-amber-400'}`}>
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.243 17.657l.707.707M6.343 6.343l.707-.707m2.828 9.9a5 5 0 117.071-7.071 5 5 0 01-7.071 7.071z" />
                                </svg>
                            </span>
                            <span className={`z-10 transition-colors duration-300 ${isDarkMode ? 'text-blue-300' : 'text-gray-500'}`}>
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            </span>
                            <div
                                className={`absolute w-7 h-7 rounded-full bg-white shadow-sm transition-all duration-300 ${isDarkMode ? 'left-14' : 'left-1'
                                    }`}
                            />
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};