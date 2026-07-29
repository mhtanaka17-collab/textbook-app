import { Link, useParams } from "react-router-dom";
import { useRecords } from "../contexts/RecordsContext";

// 教科書採用のつながりがわかるように、教科名の表示順を固定する
const SUBJECT_ORDER = ["数学Ⅰ", "数学Ⅱ", "数学Ⅲ", "数学A", "数学B"];

// 学年の表記（1年→①、2年→②、3年→③）
const GRADE_MARKS = { "1年": "①", "2年": "②", "3年": "③" };

// 教科書名・会社名・冊数を赤字で強調する会社名
const HIGHLIGHT_COMPANY = "明光出版";

// レコードの一覧から、年度ごとの列見出しを昇順で作成する
function buildYearColumns(records) {
  return [...new Set(records.map((record) => record.年度))].sort((a, b) => a - b);
}

// レコードの一覧から、固定の教科順に沿って行（学年つき）を作成する
function buildSubjectRows(records) {
  const gradeBySubject = new Map();
  records.forEach((record) => {
    if (!gradeBySubject.has(record.教科名)) {
      gradeBySubject.set(record.教科名, record.採用学年);
    }
  });

  return SUBJECT_ORDER.filter((subject) => gradeBySubject.has(subject)).map((subject) => ({
    教科名: subject,
    採用学年: gradeBySubject.get(subject),
  }));
}

export function SchoolLedger() {
  const { schoolName } = useParams();
  const decodedSchoolName = decodeURIComponent(schoolName);
  const { records: allRecords } = useRecords();

  const records = allRecords.filter((record) => record.学校名 === decodedSchoolName);
  const years = buildYearColumns(records);
  const subjectRows = buildSubjectRows(records);

  // 「教科名 + 年度」をキーにして該当レコードをすぐ引けるようにする
  const recordMap = new Map(
    records.map((record) => [`${record.教科名}_${record.年度}`, record])
  );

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
        <table className="ledger-table ledger-table--matrix">
          <thead>
            <tr>
              <th>教科名</th>
              {years.map((year) => (
                <th key={year}>{year}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {subjectRows.map((subjectRow) => {
              const gradeMark = GRADE_MARKS[subjectRow.採用学年] ?? "";

              return (
                <tr key={subjectRow.教科名}>
                  <td>{subjectRow.教科名}</td>
                  {years.map((year) => {
                    const record = recordMap.get(`${subjectRow.教科名}_${year}`);
                    const isHighlighted = record?.会社名 === HIGHLIGHT_COMPANY;

                    return (
                      <td key={year}>
                        {record ? (
                          <div className="ledger-cell">
                            <span
                              className={
                                "ledger-cell-book" + (isHighlighted ? " ledger-cell-highlight" : "")
                              }
                            >
                              {record.教科書名} / {record.会社名}
                            </span>
                            <span className="ledger-cell-count">
                              <span className={isHighlighted ? "ledger-cell-highlight" : ""}>
                                {record.冊数}冊
                              </span>{" "}
                              {gradeMark}
                            </span>
                          </div>
                        ) : (
                          <span className="ledger-cell-empty">-</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
