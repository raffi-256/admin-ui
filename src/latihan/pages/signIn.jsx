
import React from "react";
import FormSignIn from "../components/Elements/Fragments/FormSignIn.jsx";
import AuthLayout from "../../components/Elements/Layouts/AuthLayout.jsx";

function signIn() {
  return (
    <AuthLayout>
      <FormSignIn />
    </AuthLayout>
  );
}

export default signIn;
