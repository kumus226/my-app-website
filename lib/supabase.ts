import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://tvdkfalxcgapatqmzjpl.supabase.co'
const supabaseKey = 'sb_publishable_BAX3wL8_Meh3CCfcN9QDzA_EDGcJdeW'

export const supabase = createClient(supabaseUrl, supabaseKey)