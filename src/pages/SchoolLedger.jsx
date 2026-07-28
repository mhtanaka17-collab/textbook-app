import { Link, useParams } from "react-router-dom";
import adoptionRecords from "../data/adoptionRecords.json";

export function SchoolLedger() {
  const { schoolName } = useParams();
  const decodedSchoolName = decodeURIComponent(schoolName);

  const records = adoptionRecords
    .filter((record) => record.学校名 === decodedSchoolName)
    .sort((a, b) => a.年度 - b.年度 || a.採用学年.localeCompare(b.採用学年));

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>{decodedSchoolName}</h1>
          <p className="signed-in-as">教材採用台帳</p>
        </div>
        <Link className="back-link" to="/schools">
          学校一覧に戻る
        </Link>
      </header>

      <div className="table-wrapper">
        <table className="ledger-table">
          <thead>
            <tr>
              <th>年度</th>
              <th>採用学年</th>
              <th>教科名</th>
              <th>教科書名</th>
              <th>会社名</th>
              <th>冊数</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record, index) => (
              <tr key={index}>
                <td>{record.年度}</td>
                <td>{record.採用学年}</td>
                <td>{record.教科名}</td>
                <td>{record.教科書名}</td>
                <td>{record.会社名}</td>
                <td>{record.冊数}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
