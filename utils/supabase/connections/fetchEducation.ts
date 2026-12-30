
import { createServerSupabaseClient } from "../client"
import { Education } from '@/global'

export async function FetchEducation(Filter: string) {
    //connection for when only one element is needed so it only returns an object instead of a array with a single element in it
    const supabase = createServerSupabaseClient()
    const { data, error } = await supabase
        .from("EDUCATION")
        .select(`
            name,
            EDUCATION_YEARS (
                title,
                description,
                EDUCATION_PROJECTS (
                    PROJECTS (
                        title,
                        slug,
                        sort_order
                    )
                )
            )
        `)
        .eq('name', Filter)
        .order('sort_order', {referencedTable: "EDUCATION_YEARS", ascending:true})
        .order('sort_order', {referencedTable: "EDUCATION_YEARS.EDUCATION_PROJECTS.PROJECTS", ascending:true})
        .limit(1)
        .single()

    if (error) throw new Error(error.message)
    
    const education = {
        ...data,
        EDUCATION_YEARS: data.EDUCATION_YEARS.map(semester => ({
            title: semester.title,
            description: semester.description,
            PROJECTS: semester.EDUCATION_PROJECTS.flatMap(
            item => item.PROJECTS)
        }))
    }
    
    return education as Education
}