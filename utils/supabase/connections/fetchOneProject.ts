
import { createServerSupabaseClient } from "../client"
import { Project } from '@/global'

export async function FetchOneProject(Filter: string) {
    //connection for when only one element is needed so it only returns an object instead of a array with a single element in it
    const supabase = createServerSupabaseClient()
    const { data, error } = await supabase
        .from("PROJECTS")
        .select(`
            title,
            subtitle,
            setup_type,
            big_image,
            details:PROJECT_DETAILS (
                title,
                content,
                sort_order
            ),
            description:PROJECT_DESCRIPTION (
                content,
                sort_order
            ),
            sections:PROJECT_SECTIONS (
                title,
                section_type,
                sort_order,
                items:PROJECT_ITEMS (
                    content,
                    sort_order
                )
            ),
            synopsis:PROJECT_SYNOPSIS (
                content,
                sort_order
            )
        `)
        .eq('slug', Filter)
        .limit(1)
        .single()

    if (error) throw new Error(error.message)
    
    return data as Project
}