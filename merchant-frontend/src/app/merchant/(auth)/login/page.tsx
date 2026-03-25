import { LoginForm } from '@/components/merchant/LoginForm';

export const metadata = { title: '商家登入' };

export default function LoginPage() {
  return (
    <div className="w-full max-w-sm">
      {/* Logo */}
      <div className="text-center mb-8">
        <div
          className="inline-flex items-center justify-center w-14 h-14 rounded-sm mb-5 text-white font-bold text-xl"
          style={{ background: '#4945FF' }}
        >
          S
        </div>
        <h1 className="text-2xl font-bold" style={{ color: '#32324D' }}>
          歡迎回來
        </h1>
        <p className="text-sm mt-1.5" style={{ color: '#666687' }}>
          登入您的商家後台
        </p>
      </div>

      {/* Card */}
      <div
        className="bg-white rounded-sm shadow-sm p-8"
        style={{ border: '1px solid #DCDCE4' }}
      >
        <LoginForm />
      </div>

      <p className="text-center text-xs mt-6" style={{ color: '#8E8EA9' }}>
        帳號由管理員建立，如需協助請聯絡客服
      </p>
    </div>
  );
}
