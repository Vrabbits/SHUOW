import LoginForm from '@/components/auth/LoginForm';

export const metadata = {
    title: '會員登入 | Mark的尋寶屋',
    description: '登入您的 Mark的尋寶屋 帳號',
};

export default function LoginPage() {
    return (
        <div className="container-custom py-12 md:py-20 min-h-[60vh] flex items-center">
            <LoginForm />
        </div>
    );
}
