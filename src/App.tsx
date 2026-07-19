import { createBrowserRouter, RouterProvider, Outlet} from 'react-router-dom';
import { useState } from 'react';
import { Navbar } from './components/Navbar'; 
import { Footer } from './components/Footer';
import Home from './assets/Pages/Home';
import { BlogPost } from './assets/Pages/BlogPost';
import Newsitter from './assets/Pages/Newsitter';

export const RootLayout = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  return (
    <div className={`min-h-screen w-full transition-colors duration-300 ${isDarkMode ? 'bg-[#090D1F] text-white' : 'bg-white text-slate-900'}`}>
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={() => setIsDarkMode(!isDarkMode)} />
      <main>
        <Outlet context={isDarkMode} />
      </main>
      <Footer isDarkMode={isDarkMode} />
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/blog/:id',
        element: <BlogPost />,
      },
      {
        path: '/newsitter',
        element: <Newsitter />
      }
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}