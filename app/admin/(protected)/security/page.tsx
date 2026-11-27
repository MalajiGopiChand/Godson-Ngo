import { requireAdmin } from '@/lib/admin';
import SecuritySettings from '@/components/security-settings';
export default async function Security(){const{user,admin,supabase}=await requireAdmin();const{data}=await supabase.auth.mfa.listFactors();return <SecuritySettings email={user.email||''} displayName={admin.display_name} factors={data?.totp.filter(f=>f.status==='verified')||[]}/>;}
