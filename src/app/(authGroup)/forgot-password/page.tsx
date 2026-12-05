import ForgotPassword from "@/components/modules/Auth/ForgotPassword"
import AuthCentered from "@/components/modules/Auth/AuthCentered"


const forgotPasswordPage = () => {
  return (
    <AuthCentered
      title="Forgot password?"
      description="Enter your email address and we'll send you a link to reset your password."
    >
      <ForgotPassword />
    </AuthCentered>
  )
}
export default forgotPasswordPage
