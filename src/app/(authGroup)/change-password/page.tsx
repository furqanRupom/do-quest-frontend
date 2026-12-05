import NeedChangePasswordForm from "@/components/modules/Auth/ChangePassword";
import AuthCentered from "@/components/modules/Auth/AuthCentered";

interface ChangePasswordParams {
    searchParams: Promise<{ redirect?: string, email: string }>;
}
const changePasswordPage = async ({ searchParams }: ChangePasswordParams) => {
    const params = await searchParams
    return (
        <AuthCentered
            title="Welcome back!"
            description="For security, please update your password to continue."
        >
            <NeedChangePasswordForm redirectPath={params.redirect} email={params.email} />
        </AuthCentered>
    )
}
export default changePasswordPage
