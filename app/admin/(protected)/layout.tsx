import { requireAdmin } from '@/lib/admin';
import AdminShell from '@/components/admin-shell';
export const dynamic = 'force-dynamic';
export const metadata = { title: 'Godson Admin', robots: { index: false, follow: false } };
export default async function Layout({ children }: { children: React.ReactNode }) { const { user, admin } = await requireAdmin(); return <AdminShell name={admin.display_name} email={user.email || ''}>{children}</AdminShell>; }
