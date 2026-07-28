import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import adoptionRecords from "../data/adoptionRecords.json";

// ダミーデータに含まれる学校名の一覧を、登場順の重複なしで作成する
const schoolNames = [...new Set(adoptionRecords.map((record) => record.学校名))];

export function SchoolList() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate("/login");
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>学校一覧</h1>
          <p className="signed-in-as">{user?.email} でログイン中</p>
        </div>
        <button className="logout-button" onClick={handleLogout}>
          ログアウト
        </button>
      </header>

      <div className="school-button-list">
        {schoolNames.map((schoolName) => (
          <button
            key={schoolName}
            className="school-button"
            onClick={() => navigate(`/schools/${encodeURIComponent(schoolName)}`)}
          >
            {schoolName}
          </button>
        ))}
      </div>
    </div>
  );
}
