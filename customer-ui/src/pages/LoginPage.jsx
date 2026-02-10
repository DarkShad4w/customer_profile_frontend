export default function LoginPage() {
  const login = () => {
    const domain = import.meta.env.VITE_COGNITO_DOMAIN;
    const clientId = import.meta.env.VITE_COGNITO_CLIENT_ID;

    const loginUrl = `${domain}/login?client_id=${clientId}`;

    window.location.href = loginUrl;
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Customer Portal</h2>
      <button onClick={login}>Login with Cognito</button>
    </div>
  );
}
