import * as XLSX from "xlsx";

// 台帳データとして扱うために必須の列名
const REQUIRED_COLUMNS = ["学校名", "年度", "採用学年", "教科名", "教科書名", "会社名", "冊数"];
const DATA_SHEET_NAME = "データ";

// アップロードされたExcelファイル(ArrayBuffer)を、台帳用のレコード配列に変換する
export function parseAdoptionRecords(arrayBuffer) {
  const workbook = XLSX.read(arrayBuffer, { type: "array" });

  const sheetName = workbook.SheetNames.includes(DATA_SHEET_NAME)
    ? DATA_SHEET_NAME
    : workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];

  if (!sheet) {
    throw new Error("Excelファイルにシートが見つかりませんでした。");
  }

  const rows = XLSX.utils.sheet_to_json(sheet, { defval: "" });

  if (rows.length === 0) {
    throw new Error("シートにデータが1行もありませんでした。");
  }

  const missingColumns = REQUIRED_COLUMNS.filter((column) => !(column in rows[0]));
  if (missingColumns.length > 0) {
    throw new Error(
      "必要な列が見つかりませんでした: " + missingColumns.join("、")
    );
  }

  // 「難易度」列は任意（無い場合は教科ごとのデフォルト値にフォールバックする）
  const hasDifficultyColumn = "難易度" in rows[0];

  return rows.map((row) => ({
    学校名: String(row.学校名),
    年度: Number(row.年度),
    採用学年: String(row.採用学年),
    教科名: String(row.教科名),
    教科書名: String(row.教科書名),
    会社名: String(row.会社名),
    冊数: Number(row.冊数),
    ...(hasDifficultyColumn ? { 難易度: String(row.難易度) } : {}),
  }));
}
