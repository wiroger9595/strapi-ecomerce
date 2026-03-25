'use client';

import { useActionState } from 'react';
import { loginAction, type LoginState } from '@/actions/auth';

const initialState: LoginState = { error: null };

const inputStyle = {
  border: '1px solid #DCDCE4',
  color: '#32324D',
  background: '#FFFFFF',
};
const inputFocusStyle = {
  border: '1px solid #4945FF',
  boxShadow: '0 0 0 2px rgba(73,69,255,0.15)',
};

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState);

  return (
    <form action={action} className="space-y-5">
      {state.error && (
        <div
          className="flex items-start gap-2.5 p-3 rounded-sm text-sm"
          style={{ background: '#FFF0F0', border: '1px solid #F5C0BE', color: '#D02B20' }}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth={2}>
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          {state.error}
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: '#32324D' }}>
          Email
        </label>
        <input
          name="identifier"
          type="email"
          required
          autoComplete="email"
          placeholder="merchant@example.com"
          className="w-full px-3 py-2.5 text-sm rounded-sm outline-none transition-all"
          style={inputStyle}
          onFocus={e => Object.assign(e.currentTarget.style, inputFocusStyle)}
          onBlur={e => Object.assign(e.currentTarget.style, inputStyle)}
        />
      </div>

      <div>
        <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wide" style={{ color: '#32324D' }}>
          密碼
        </label>
        <input
          name="password"
          type="password"
          required
          autoComplete="current-password"
          placeholder="••••••••"
          className="w-full px-3 py-2.5 text-sm rounded-sm outline-none transition-all"
          style={inputStyle}
          onFocus={e => Object.assign(e.currentTarget.style, inputFocusStyle)}
          onBlur={e => Object.assign(e.currentTarget.style, inputStyle)}
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="w-full py-2.5 text-sm font-semibold text-white rounded-sm transition-opacity disabled:opacity-60"
        style={{ background: '#4945FF' }}
      >
        {pending ? '登入中...' : '登入'}
      </button>
    </form>
  );
}
