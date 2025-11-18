import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://yjnenqjfnfvzhdzjlysx.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlqbmVucWpmbmZ2emhkempseXN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0NTk1MTYsImV4cCI6MjA3OTAzNTUxNn0.CK0w2lIK-4WVB01o9sWYEbem9_aoLgBwiq2XF_HDoU0'

export const supabase = createClient(supabaseUrl, supabaseKey)