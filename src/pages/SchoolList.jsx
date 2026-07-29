import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useRecords } from "../contexts/RecordsContext";

export function SchoolList() {
  const { user, signOut } = useAuth();
  const { records, uploadExcelFile, uploadError } = useRecords();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  // 台帳データに含まれる学校名の一覧を、登場順の重複なしで作成する
  const schoolNames = [...new Set(records.map((record) => record.学校名))];

  const handleLogout = async () => {
    await signOut();
    navigate("/login");
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (file) {
      await uploadExcelFile(file);
    }
    // 同じファイルを連続して選び直せるよう、選択状態をリセットする
    event.target.value = "";
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>学校一覧</h1>
          <p className="signed-in-as">{user?.email} でログイン中</p>
        </div>
        <div className="header-actions">
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx,.xls"
            onChange={handleFileChange}
            hidden
          />
          <button className="upload-button" onClick={() => fileInputRef.current?.click()}>
            Excelをアップロード
          </button>
          <button className="logout-button" onClick={handleLogout}>
            ログアウト
          </button>
        </div>
      </header>

      {uploadError && <p className="error-message">{uploadError}</p>}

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
