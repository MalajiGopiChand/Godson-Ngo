import AuthForm from '@/components/auth-form';
export const metadata = { title: 'Administrator Login | Godson', robots: { index: false, follow: false } };
export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) { const query = await searchParams; return <AuthForm accessError={query.error === 'access'} />; }
