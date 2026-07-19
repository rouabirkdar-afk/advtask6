export interface PostSection {
    heading?: string;
    sectionImage?: string;
    sectionContent: string;
}

export interface Post {
    id: number;
    author: string;
    date: string;
    title: string;
    description: string;
    tags: string[];
    image: string;
    sections: PostSection[];
}

export const INITIAL_JSON_POSTS: Post[] = [
    { 
        id: 4, 
        author: "Olivia Rhye", 
        date: "1 Jan 2026", 
        title: "Grid system for better Design User Interface", 
        description: "A grid system is a design tool used to arrange content on a webpage.", 
        tags: ["Design", "Interface"], 
        image: "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=1200",
        sections: [
            {
                heading: "Introduction to Grid Frameworks",
                sectionImage: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800",
                sectionContent: "Just as the predictability of a city grid helps locals and tourists get around easily, so do webpage grids provide a structure."
            },
            {
                heading: "Common Grid Structures in Websites",
                sectionImage: "https://images.unsplash.com/photo-1581291518655-9523c9320951?w=800",
                sectionContent: "A grid is made up of columns, gutters, and margins that provide a structure for the layout."
            }
        ]
    },
    { 
        id: 1, 
        author: "Olivia Rhye", 
        date: "1 Jan 2026", 
        title: "UX review presentations", 
        description: "How do you create compelling presentations?", 
        tags: ["Design", "Research"], 
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
        sections: [
            {
                heading: "Aligning Teams",
                sectionContent: "Digital design systems require detailed, data-driven visual presentations to align interdisciplinary product teams efficiently."
            }
        ]
    }
];

export const ALL_MOCK_POSTS = INITIAL_JSON_POSTS;