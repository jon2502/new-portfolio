export type Project = {
    title?: string;
    subtitle?: string;
    setup_type: number
    big_image?: string;
    details?: {
        title: string;
        content: string;
        sort_order: number;
    }[];
    description?: {
        content: string;
        sort_order: number;
    }[];
    sections: {
        title?: string;
        section_type: number;
        sort_order: number;
        items: {
            content:InfoContent;
            sort_order: number;
        }[]
    }[];
    synopsis?: {
        content: string;
        sort_order: number;
    }[]
}

type InfoContent = {
    Text: string;
    Image: string;
    OriginalIMG: string;
    NewIMG: string;
    Link: string;
}

export type Education = {
    name: string
    EDUCATION_YEARS : Education_Year[]
}

type Education_Year = {
    title: string;
    description: string;
    PROJECTS: {
    title: string;
    slug: string;
    sort_order: number;
    }[];
}



