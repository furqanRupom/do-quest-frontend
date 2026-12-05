import AuthCentered from "@/components/modules/Auth/AuthCentered"
import ResetPassword from "@/components/modules/Auth/ResetPassword"

interface ResetPasswordParams {
    searchParams: Promise<{ redirect?: string, token: string }>;
}
const resetPasswordPage = async ({ searchParams }: ResetPasswordParams) => {
    const token = (await searchParams)?.token
    return (
        <AuthCentered
            title="Reset password"
            description="Choose a new password to regain access to your account."
        >
            <ResetPassword token={token} />
        </AuthCentered>
    )
}
export default resetPasswordPage
