import { useEffect, useState } from "react";
import { api } from "../api";
import { AuthContext } from "../auth";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("/auth/whoami").then((d) => setUser(d.user)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const logout = async () => { await api("/auth/logout", "POST"); setUser(null); };

  return <AuthContext.Provider value={{ user, setUser, loading, logout }}>{children}</AuthContext.Provider>;
}
