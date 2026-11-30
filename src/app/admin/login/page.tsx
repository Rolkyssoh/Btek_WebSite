import { redirect } from 'next/navigation';
import { isAdmin } from '@/lib/admin/auth';
import { LoginForm } from '@/components/admin/login-form';

export const dynamic = 'force-dynamic';

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect('/admin/articles');

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-12">
      <LoginForm />
    </div>
  );
}
