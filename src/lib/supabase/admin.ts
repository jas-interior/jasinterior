import { createClient } from '@supabase/supabase-js'

// Service role — only use in API routes, NEVER in client components
export function createAdminClient() {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const key =
    serviceRoleKey && serviceRoleKey !== 'placeholder_service_role_key'
      ? serviceRoleKey
      : process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    key,
    { auth: { autoRefreshToken: false, persistSession: false } }
  )
}
