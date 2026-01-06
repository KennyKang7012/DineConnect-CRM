# 遷移紀錄：SQLite 遷移至 PostgreSQL 執行過程

本文件紀錄了實際執行資料庫遷移的過程、遇到的問題及最終驗證結果。

## 1. 執行紀錄

### 環境準備
1.  安裝必要套件：`uv add python-dotenv`。
2.  初始化 PostgreSQL 資料夾：使用 `initdb` 建立 Data Cluster。
3.  建立專案資料庫：`createdb dineconnect_crm`。

### 資料遷移執行
1.  配置 `.env`：設定 `POSTGRES_USER=kennykang` (由於 macOS Homebrew 預設權限)。
2.  執行遷移腳本：`uv run python scripts/migrate_to_postgres.py`。

## 2. 遷移統計
*   **客戶資料**：50 筆成功遷移。
*   **交易紀錄**：200 筆成功遷移。

## 3. 故障排除 (Troubleshooting)
### 角色不存在錯誤
*   **問題**：報錯 `FATAL: role "postgres" does not exist`。
*   **解決**：將 `.env` 中的 `POSTGRES_USER` 改為系統帳號 `kennykang`，並允許空密碼連線。

## 4. 驗證結果
啟動後端後，從 Log 中確認 SQLAlchemy 成功連接到 PostgreSQL：
```text
INFO:     Started server process [38730]
2026-01-07 00:50:32,478 INFO sqlalchemy.engine.Engine select pg_catalog.version()
INFO:     Application startup complete.
```
