# 故障排除紀錄：解決 `uvicorn` 啟動失敗問題

## 問題描述
當執行 `uv run uvicorn app.main:app --reload` 時，系統回報以下錯誤：
```text
error: Failed to spawn: `uvicorn`
  Caused by: No such file or directory (os error 2)
```

## 根本原因分析
經調查發現，後端虛擬環境 (`backend/.venv`) 是在專案路徑曾為 `CRM_System` 時建立的。由於虛擬環境中的可執行檔（如 `uvicorn`）包含絕對路徑的 Shebang (SH-Bang) 行，當專案目錄被重命名或移動至 `DineConnect-CRM` 後，預設的 Python 直譯器路徑失效，導致無法正確啟動程序。

## 解決方案
重新同步虛擬環境，以確保所有內部路徑均指向正確的當前路徑。

### 執行步驟
1. **進入後端目錄**：
   ```bash
   cd backend
   ```
2. **移除舊的虛擬環境**：
   ```bash
   rm -rf .venv
   ```
3. **使用 `uv` 重新同步環境**：
   ```bash
   uv sync
   ```

## 驗證結果
1. **檢查路徑**：
   執行 `head -n 1 .venv/bin/uvicorn` 確認路徑已更新為目前的 `DineConnect-CRM` 目錄。
2. **啟動測試**：
   執行 `uv run uvicorn app.main:app --reload` 成功啟動伺服器，並顯示：
   `INFO: Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)`。

## 建議
若未來專案目錄再次發生變動（如資料夾重命名），請務必執行 `uv sync` 以重新配置環境。
