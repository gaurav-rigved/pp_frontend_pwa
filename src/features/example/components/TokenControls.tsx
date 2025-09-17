import useAuthStore from "@/store/useAuthStore";

export default function TokenControls() {
  const token = useAuthStore((s) => s.token);
  const setToken = useAuthStore((s) => s.setToken);
  const logout = useAuthStore((s) => s.logout);

  return (
    <div
      className="flex items-center gap-3 rounded-md border p-3 bg-ef-card border-ef-accent text-ef-text"
     
    >
      <div className="flex-1">
        <strong>Auth token:</strong> {token ? token.slice(0, 8) + "..." : "(none)"}
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => setToken("demo-token-123")}
          className="rounded-md px-3 py-2 bg-ef-secondary text-ef-light"
        >
          Set Token
        </button>
        <button
          onClick={() => logout()}
          className="rounded-md px-3 py-2 bg-ef-primary text-ef-light"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
