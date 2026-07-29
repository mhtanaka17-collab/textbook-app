import { createContext, useContext, useEffect, useState } from "react";
import defaultRecords from "../data/adoptionRecords.json";
import { parseAdoptionRecords } from "../lib/excelParser";

// アップロードした台帳データをブラウザに保存しておくためのキー
const STORAGE_KEY = "textbook-app:adoptionRecords";

const RecordsContext = createContext(null);

// localStorageに保存済みのデータがあればそれを使い、無ければダミーデータを使う
function loadInitialRecords() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    // 保存内容が壊れていた場合はダミーデータにフォールバックする
  }
  return defaultRecords;
}

export function RecordsProvider({ children }) {
  const [records, setRecords] = useState(loadInitialRecords);
  const [uploadError, setUploadError] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }, [records]);

  // アップロードされたExcelファイルを読み込み、台帳データを置き換える
  const uploadExcelFile = async (file) => {
    setUploadError("");
    try {
      const arrayBuffer = await file.arrayBuffer();
      const parsedRecords = parseAdoptionRecords(arrayBuffer);
      setRecords(parsedRecords);
    } catch (error) {
      setUploadError(error.message || "Excelファイルの読み込みに失敗しました。");
    }
  };

  const value = { records, uploadExcelFile, uploadError };

  return <RecordsContext.Provider value={value}>{children}</RecordsContext.Provider>;
}

export function useRecords() {
  return useContext(RecordsContext);
}
