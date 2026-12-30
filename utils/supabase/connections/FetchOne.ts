
import { createServerSupabaseClient } from "../client"

export async function FetchOne(Table: string, Column: string, Filter: string) {
    //connection for when only one element is needed so it only returns an object instead of a array with a single element in it
    const supabase = createServerSupabaseClient()
    const { data, error } = await supabase
        .from(Table)
        .select()
        .eq(Column, Filter)
        .limit(1)
        .single()

    if (error) throw new Error(error.message)
    console.log(data)
    return data
}