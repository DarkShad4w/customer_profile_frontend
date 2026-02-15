export default function LoginPage() {
  const login = () => {
    const domain = import.meta.env.VITE_COGNITO_DOMAIN;
    const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID;
    const redirectUri = import.meta.env.VITE_COGNITO_REDIRECT_URI;

    const loginUrl = `https://${domain}/login?response_type=code&client_id=${clientId}&redirect_uri=${encodeURIComponent(
      redirectUri
    )}&scope=openid+email+profile`;

    window.location.href = loginUrl;
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Customer Portal</h2>
      <button onClick={login}>Login with Cognito</button>
    </div>
  );
}
