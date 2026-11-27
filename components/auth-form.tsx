'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, LockKeyhole, LoaderCircle, ChevronLeft, ShieldCheck } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
export default function AuthForm({ recovery = false, accessError = false }: { recovery?: boolean; accessError?: boolean }) {
  const [visible, setVisible] = useState(false); const [forgot, setForgot] = useState(false); const [busy, setBusy] = useState(false); const [error, setError] = useState(accessError ? 'This account is not an authorised administrator, or database setup is incomplete.' : ''); const [message, setMessage] = useState(''); const [factor, setFactor] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError(''); setMessage(''); setBusy(true); const d = new FormData(e.currentTarget); const supabase = createClient();
    try {
      if (recovery) {
        const password = String(d.get('password')); if (password !== d.get('confirm')) throw new Error('Passwords must match.');
        const { error } = await supabase.auth.updateUser({ password, data: { password_changed_at: new Date().toISOString() } }); if (error) throw error;
        await supabase.auth.signOut(); setMessage('Password updated. Return to login to sign in.');
      } else if (forgot) {
        const { error } = await supabase.auth.resetPasswordForEmail(String(d.get('email')), { redirectTo: `${location.origin}/auth/callback?next=/admin/reset-password` }); if (error) throw error;
        setMessage('If this is an authorised account, a recovery email will arrive shortly.');
      } else if (factor) {
        const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: factor, code: String(d.get('code')) }); if (error) throw error; location.assign('/admin/dashboard');
      } else {
        const email = String(d.get('email')).trim().toLowerCase();
        const { error } = await supabase.auth.signInWithPassword({ email, password: String(d.get('password')) });
        if (error) throw new Error(error.status === 429 ? 'Too many sign-in attempts. Please wait a moment and try again.' : 'Unable to sign in. Check your administrator email and password.');
        const { data: factors } = await supabase.auth.mfa.listFactors(); const totp = factors?.totp.find(f => f.status === 'verified');
        if (totp) setFactor(totp.id); else {
          const { data, error: membershipError } = await supabase.rpc('is_admin');
          if (membershipError || !data) { await supabase.auth.signOut(); throw new Error('Administrator access is unavailable. Check the account and database setup.'); }
          location.assign('/admin/dashboard');
        }
      }
    } catch (e) { setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.'); } finally { setBusy(false); }
  }
  return <div className="auth-page"><aside className="auth-brand-panel"><img className="auth-backdrop" src="/media/community-outreach.png" alt="" /><div className="auth-brand-content"><Link href="/"><img className="auth-logo" src="/media/godson-logo.jpeg" alt="Godson Social Service Society" /></Link><span className="eyebrow">GODSON SOCIAL SERVICE SOCIETY</span><h1>A little care.<br />A brighter tomorrow.</h1><p>Helping you nurture the stories, people and work behind our community.</p><span className="auth-security"><ShieldCheck size={18} /> Private administrator workspace</span></div></aside><main className="auth-main"><Link href="/" className="text-link auth-back"><ChevronLeft size={16} />Back to website</Link><div className="auth-card"><span className="auth-lock"><LockKeyhole size={24} /></span><div className="eyebrow green">GODSON ADMIN</div><h2>{recovery ? 'Set a new password' : forgot ? 'Reset your password' : factor ? 'Two-step verification' : 'Welcome back.'}</h2><p>{recovery ? 'Choose a strong password for your administrator account.' : forgot ? 'We’ll send a secure recovery link to your email.' : factor ? 'Enter the six-digit code from your authenticator app.' : 'Sign in to manage your organisation’s digital presence.'}</p><form onSubmit={submit}>{!recovery && !factor && <label>Email address<input required type="email" name="email" autoComplete="username" placeholder="Your email address" /></label>}{(!forgot && !factor || recovery) && <label>{recovery ? 'New password' : 'Password'}<div className="password-field"><input required type={visible ? 'text' : 'password'} name="password" minLength={recovery ? 12 : 8} autoComplete={recovery ? 'new-password' : 'current-password'} placeholder={recovery ? 'At least 12 characters' : 'Your password'} /><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>}{recovery && <label>Confirm new password<input required type="password" name="confirm" minLength={12} autoComplete="new-password" /></label>}{factor && <label>Authenticator code<input required name="code" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="one-time-code" /></label>}{error && <div className="alert error" role="alert">{error}</div>}{message && <div className="alert success" role="status">{message}</div>}<button type="submit" className="button" disabled={busy}>{busy && <LoaderCircle size={17} className="spin" />}{busy ? 'Please wait…' : recovery ? 'Update password' : forgot ? 'Send recovery link' : factor ? 'Verify and sign in' : 'Sign in securely'}</button>{!recovery && !factor && <button type="button" className="auth-forgot text-link" onClick={() => { setForgot(!forgot); setError(''); setMessage(''); }}>{forgot ? 'Back to sign in' : 'Forgot password?'}</button>}{recovery && <Link className="text-link auth-forgot" href="/admin/login">Return to login</Link>}</form><div className="auth-footnote"><ShieldCheck size={15} />Authorised administrators only. Access is protected.</div></div></main></div>;
}
