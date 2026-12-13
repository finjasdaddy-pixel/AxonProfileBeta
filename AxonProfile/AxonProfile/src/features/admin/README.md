# Admin feature

Before adding actions, implement server-side authorization based on `admin_roles` using the authenticated user's ID. Never trust a client-side role flag. Audit moderation actions and test RLS policies. A secure suspension system should include a server-only workflow and clear recovery process.
