export interface BlogSection {
    id: string;
    image?: string;
    content: string;
}

export interface Article {
    id: string;
    title: string;
    description: string;
    mainImage: string;
    categories: string[];
    sections: BlogSection[];
    date: string;
    author: string;
}