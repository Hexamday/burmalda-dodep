import { useEffect, useState } from "react";

const API = import.meta.env.VITE_API_URL;

export default function App() {
  const [session, setSession] = useState<any>(null);
  const id = new URLSearchParams(location.search).get("id");

  useEffect(() => {
    if (id) {
      fetch(`${API}/api/session/${id}`)
        .then(r => r.json())
        .then(setSession);
    }
  }, [id]);

  if (!session) return <div style={{color:"#fff"}}>Загрузка…</div>;

  return (
    <div style={{background:"#000",color:"#fff",minHeight:"100vh"}}>
      <h1>burmalda-dodep</h1>
      <pre>{JSON.stringify(session, null, 2)}</pre>
    </div>
  );
}