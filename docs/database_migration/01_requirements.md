# 需求文件：SQLite 遷移至 PostgreSQL

本文件紀錄了將 DineConnect-CRM 資料庫從 SQLite 遷移至 PostgreSQL 的技術需求與規劃。

## 1. 遷移背景與目的
*   **併發處理**：提升資料庫在多使用者同時存取時的穩定性。
*   **資料一致性**：利用 PostgreSQL 強大的約束與交易機制確保資料正確。
*   **擴充性**：為未來功能擴展與雲端部署（如 Heroku, AWS RDS）打好基礎。

## 2. 技術規格
*   **資料庫系統**：PostgreSQL 14+
*   **連線驅動**：`psycopg2-binary`
*   **環境配置**：使用 `python-dotenv` 管理資料庫連線字串，避免硬編碼。

## 3. 實作規劃
### 後端配置修改
*   支援 `.env` 檔案載入。
*   動態建構 `DATABASE_URL`：優先使用環境變數中的連線資訊，若無則回退至 SQLite 以支援輕量開發。

### 資料遷移策略
*   開發專用遷移腳本 `migrate_to_postgres.py`。
*   步驟：啟動引擎 -> 建立 Schema -> 批次讀取 SQLite 資料 -> 轉換為 SQLModel 物件 -> 寫入 PostgreSQL。

## 4. 驗證標準
*   所有現有資料（客戶、交易）必須完整轉移。
*   後端 API 必須能在不修改邏輯的情況下，透過 PostgreSQL 正常運作。
