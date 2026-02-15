import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { exchangeCodeForTokens, parseJwt } from "./cognitoService";
import { useAuth } from "./AuthContext";

export default function OidcCallback() {
  const navigate = useNavigate();
  const { completeLogin } = useAuth();
  const executed = useRef(false);

  useEffect(() => {
    if (executed.current) return;
    executed.current = true;

    async function handleCallback() {
      const params = new URLSearchParams(window.location.search);
      const code = params.get("code");

      // 🚨 CRITICAL FIX
      if (!code) {
        console.warn("No code found → redirecting to login");
        navigate("/login", { replace: true });
        return;
      }

      try {
        const tokens = await exchangeCodeForTokens(code);

        const accessToken = tokens.access_token || tokens.AccessToken;
        const idToken = tokens.id_token || tokens.IdToken;
        const refreshToken = tokens.refresh_token || tokens.RefreshToken;

        if (!accessToken || !idToken) {
          throw new Error("Tokens missing from Cognito response");
        }

        localStorage.setItem("access_token", accessToken);
        localStorage.setItem("id_token", idToken);
        if (refreshToken) {
          localStorage.setItem("refresh_token", refreshToken);
        }

        const userInfo = parseJwt(idToken);

        completeLogin({
          user: userInfo.email,
          role: userInfo["cognito:groups"]?.[0] || "USER",
          tokens,
        });

        navigate("/dashboard", { replace: true });

      } catch (err) {
        console.error("Token exchange failed:", err);

        // 🚨 IMPORTANT — failed login must go back to login
        navigate("/login", { replace: true });
      }
    }

    handleCallback();
  }, [navigate, completeLogin]);

  return <div>Signing you in...</div>;
}
