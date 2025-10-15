"use client";

import React from "react";
import { useTheme } from "next-themes";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";

const OathGoogle = () => {
  const { systemTheme, theme } = useTheme();
  return (
    <GoogleOAuthProvider clientId='<your_client_id>'>
      <GoogleLogin
        theme={(theme === "system" ? systemTheme : theme) === "dark" ? "filled_black" : "outline"}
        onSuccess={(credentialResponse) => {
          console.log(credentialResponse);
        }}
        onError={() => {
          console.log("Login Failed");
        }}
      />
    </GoogleOAuthProvider>
  );
};

export default OathGoogle;
