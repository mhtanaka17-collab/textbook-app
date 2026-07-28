import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

// 未ログインの場合はログイン画面へリダイレクトし、ログイン済みの場合のみ画面を表示する
export function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <p className="status-message">読み込み中...</p>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
