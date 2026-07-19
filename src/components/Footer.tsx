interface FooterProps {
    isDarkMode: boolean;
}

export const Footer = ({ isDarkMode }: FooterProps) => {

    const links = [
        { name: "Twitter", url: "https://twitter.com" },
        { name: "LinkedIn", url: "https://linkedin.com" },
        { name: "Email", url: "mailto:your-email@example.com" },
        { name: "RSS feed", url: "#" },
        { name: "Add to Feedly", url: "#" }
    ];

    return (
        <footer className={`w-full py-8 mt-20 border-t transition-colors duration-300 ${isDarkMode ? 'bg-[#090D1F] border-gray-800 text-gray-400' : 'bg-white border-gray-200 text-gray-600'
            }`}>
            <div className="container mx-auto px-4 max-w-7xl flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left text-sm md:text-base">
                <span className="order-2 sm:order-1 text-gray-550"> © 2026 </span>
                <div className="order-1 sm:order-2 flex flex-col sm:flex-row items-center sm:items-start gap-y-3 sm:gap-x-5">
                    {links.map((link, idx) => (
                        <a
                            key={idx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`transition-colors hover:text-purple-600 dark:hover:text-purple-400 ${isDarkMode ? 'text-gray-400' : 'text-[#1A2434]'
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

            </div>
        </footer>
    );
};