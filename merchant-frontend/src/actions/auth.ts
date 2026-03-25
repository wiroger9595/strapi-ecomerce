'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export interface LoginState {
  error: string | null;
}

export async function loginAction(
  prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const identifier = formData.get('identifier') as string;
  const password = formData.get('password') as string;

  if (!identifier || !password) {
    return { error: '請填寫 Email 和密碼' };
  }

  let jwt: string;
  try {
    const res = await fetch(`${STRAPI_URL}/api/auth/local`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, password }),
    });

    if (!res.ok) {
      return { error: 'Email 或密碼錯誤，請重新確認' };
    }

    const data = await res.json();
    jwt = data.jwt;
  } catch {
    return { error: '伺服器連線失敗，請稍後再試' };
  }

  const cookieStore = await cookies();
  cookieStore.set('ms_token', jwt, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect('/merchant/dashboard');
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('ms_token');
  redirect('/merchant/login');
}
