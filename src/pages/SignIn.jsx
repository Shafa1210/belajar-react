import React, { useContext } from "react";
import AuthLayout from "../components/Layouts/AuthLayout";
import FormSignIn from "../components/Fragments/FormSignIn";
import { loginService } from "../services/AuthService";
import { AuthContext } from "../context/authContext";

function SignIn() {
  const { login } = useContext(AuthContext);

  const handleLogin = async (email, password, setSubmitting) => {
    try {
      const { refreshToken } = await loginService(email, password);
      login(refreshToken);
    } catch (err) {
      console.error(err.msg);
    } finally {
      if (setSubmitting) setSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <FormSignIn onSubmit={handleLogin} />
    </AuthLayout>
  );
}

export default SignIn;