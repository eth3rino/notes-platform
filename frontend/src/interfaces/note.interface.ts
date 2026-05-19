export interface Note {
    id: number;
    // userid: number;
    title: string;
    content: string;
    archived: boolean;
    categories?: NoteCategory[];
    createdAt: string;
    updatedAt: string;
}

export interface NoteCategory {
    category: Category;
}

export interface Category {
    id: number;
    name: string;
}