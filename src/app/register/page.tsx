import RegisterForm from '@/components/auth/RegisterForm';

export const metadata = {
    title: '建立帳號 | Mark的尋寶屋',
    description: '建立您的 Mark的尋寶屋 帳號',
};

export default function RegisterPage() {
    return (
        <div className="container-custom py-12 md:py-20 min-h-[60vh] flex items-center">
            <RegisterForm />
        </div>
    );
}
