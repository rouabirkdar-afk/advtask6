import { createSlice } from '@reduxjs/toolkit';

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

interface BlogState {
    posts: Post[];
}

const basePosts: Omit<Post, 'id'>[] = [
    {
        author: "Olivia Rhye",
        date: "1 Jan 2026",
        title: "Grid system for better Design User Interface",
        description: "A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines...",
        tags: ["Design", "Interface"],
        image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1200",
        sections: [
            {
                sectionContent: "A grid system is a design tool used to arrange content on a webpage. It is a series of vertical and horizontal lines that create a matrix of intersecting points, which can be used to align and organize page elements. Grid systems are used to create a consistent look and feel across a website."
            },
            {
                heading: "Common Grid Structures in Websites and Interfaces",
                sectionImage: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800",
                sectionContent: "A grid is made up of columns, gutters, and margins that provide a structure for the layout of elements on a page. There are three common grid types used in websites and interfaces: column grid, modular grid, and hierarchical grid."
            },
            {
                heading: "Breaking Down the Grid",
                sectionContent: "Regardless of the type of grid you are using, the grid is made up of three elements: columns, gutters, and margins. Columns take up most of the real estate in a grid. Gutters are the space between columns."
            }
        ]
    },
    {
        author: "Olivia Rhye",
        date: "1 Jan 2026",
        title: "UX review presentations",
        description: "How do you create compelling presentations that wow your colleagues and impress your managers?",
        tags: ["Design", "Research", "Presentation"],
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
        sections: [
            {
                heading: "Introduction to UX Presentations",
                sectionContent: "Digital design systems require detailed, data-driven visual presentations to align interdisciplinary product teams efficiently. Creating a compelling UX presentation means telling a story about user needs and product goals."
            },
            {
                heading: "Structuring Your Slides",
                sectionImage: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800",
                sectionContent: "Start with the problem statement, showcase user research, present wireframes, and conclude with the final design and next steps. Keep layouts clean and focus on data points that matter."
            }
        ]
    },
    {
        author: "Phoenix Baker",
        date: "1 Jan 2026",
        title: "Migrating to Linear 101",
        description: "Linear helps streamline software projects, sprints, tasks, and bug tracking. Here's how to get started.",
        tags: ["Design", "Research"],
        image: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800",
        sections: [
            {
                heading: "Why Switch to Linear?",
                sectionContent: "Linear helps manage software development cycles, sprints, tasks, and bug tracking. It's exceptionally fast, syncs in real-time, and is designed to keep developers and designers in flow."
            },
            {
                heading: "Setting Up Your First Cycle",
                sectionImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800",
                sectionContent: "Cycles are similar to sprints. Learn how to configure your team workspace, automate task assignments, and integrate with GitHub seamlessly."
            }
        ]
    },
    {
        author: "Lana Steiner",
        date: "1 Jan 2026",
        title: "Building your API Brand",
        description: "The importance of creating a robust and identifiable brand identity for your public-facing APIs.",
        tags: ["Interface"],
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
        sections: [
            {
                heading: "The Power of Public APIs",
                sectionContent: "The rise of RESTful APIs has been driven by a need for tools to create, test, and manage public endpoints. Your API is a product, and like any product, it needs a strong brand identity."
            },
            {
                heading: "Designing Great Documentation",
                sectionImage: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800",
                sectionContent: "Developers love clear, interactive, and beautifully designed API documentation. Good design here can be the difference between adoption and abandonment."
            }
        ]
    },
    {
        author: "Sana Steiner",
        date: "7 Jan 2026",
        title: "Fashion Modeling ",
        description: "The importance of creating a robust and identifiable brand identity for your public-facing APIs.",
        tags: ["fashion", "style"],
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800",
        sections: [
            {
                heading: " The Classic Model Pose",
                sectionImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800",
                sectionContent: "The Classic Model Pose is a staple in fashion photography and one of the best model poses. It involves standing with one foot in front of the other, slightly bending your front leg, and placing your hands on your hips. By creating interesting shapes with your body and elongating your neck, you’ll create a flattering silhouette- remember to keep your expression natural and relaxed."
            },
            {
                heading: "The Leaning Forward Pose",
                sectionImage: "https://cdn.shopify.com/s/files/1/2303/2711/files/Fashion_Photography_for_E-Commerce_How_to_Capture_Your_Model_and_Clothing_in_the_Best_Light_2.jpg?v=1684706557",
                sectionContent: "Leaning slightly towards the camera creates an engaging connection with the viewer. It brings focus to facial expressions and highlights the intricate design and details of the clothing layout."
            }
        ]
    },
    {
        author: "Lana Steiner",
        date: "20 Jan 2026",
        title: "Building your API Brand",
        description: "The importance of creating a robust and identifiable brand identity for your public-facing APIs.",
        tags: ["beauty", "style", "skincare"],
        image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800",
        sections: [
            {
                heading: "The Power of Public APIs",
                sectionImage: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800",
                sectionContent: "The rise of RESTful APIs has been driven by a need for tools to create, test, and manage public endpoints. Your API is a product, and like any product, it needs a strong brand identity."
            },
            {
                heading: "Designing Great Documentation",
                sectionImage: "https://images.unsplash.com/photo-1608248597481-496100c8c836?w=800",
                sectionContent: "Developers love clear, interactive, and beautifully designed API documentation. Good design here can be the difference between adoption and abandonment."
            }
        ]
    },
    {
        author: "Lana Steiner",
        date: "25 Jan 2026",
        title: "Beauty ",
        description: "The importance of creating a robust and identifiable brand identity for your public-facing APIs.",
        tags: ["beauty", "fitness", "health"],
        image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800",
        sections: [
            {
                heading: "The Power of Public APIs",
                sectionImage: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800",
                sectionContent: "The rise of RESTful APIs has been driven by a need for tools to create, test, and manage public endpoints. Your API is a product, and like any product, it needs a strong brand identity."
            },
            {
                heading: "Designing Great Documentation",
                sectionImage: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800",
                sectionContent: "Developers love clear, interactive, and beautifully designed API documentation. Good design here can be the difference between adoption and abandonment."
            }
        ]
    }

];

const generatedPosts: Post[] = [];
for (let i = 0; i < 50; i++) {
    const base = basePosts[i % basePosts.length];
    generatedPosts.push({
        ...base,
        id: i + 1,
        title: i >= 4 ? `${base.title} (Vol. ${Math.floor(i / basePosts.length) + 1})` : base.title
    });
}

const initialState: BlogState = {
    posts: generatedPosts,
};

export const blogSlice = createSlice({
    name: 'blog',
    initialState,
    reducers: {
        addPost: (state, action: { payload: Post }) => { state.posts.push(action.payload); },
        deletePost: (state, action: { payload: number }) => { state.posts = state.posts.filter(post => post.id !== action.payload); }
    },
});

export const { addPost, deletePost } = blogSlice.actions;
export default blogSlice.reducer;