import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { useState } from 'react';
import { Footer } from './Footer';

export const RootLayout = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    return (
        <div className={`min-h-screen w-full transition-colors duration-300 ${isDarkMode ? 'bg-[#090D1F] text-white' : 'bg-white text-[#1A2434]'
            }`}>

            <Navbar isDarkMode={isDarkMode} toggleDarkMode={() => setIsDarkMode(!isDarkMode)} />

            <main>
                <Outlet context={isDarkMode} />
            </main>
            <Footer isDarkMode={isDarkMode} />

        </div>
    );
};