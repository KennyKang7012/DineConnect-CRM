# 智慧餐飲 CRM 系統開發計畫

本文件根據 `docs/CRM_PRD_Prompt.md` 整理專案需求與實作規劃，供您確認。

## 專案目標
開發一套餐飲客戶關係管理系統 (CRM)，整合顧客資料與消費紀錄，提供顧客 360 度視圖、食安警示（過敏原）、沈睡顧客分析 (RFM)，並支援資料匯入。

## 需要您確認的事項

- [x] **前端框架選擇**：目前規劃使用 **React** (搭配 Vite + Tailwind CSS)，這是否符合您的期望？
- [x] **資料庫**：將使用 **PostgreSQL**。開發環境建議使用 Docker 建置或本地安裝，您偏好哪種方式？(預設將提供 Docker Compose 配置)
- [x] **資料欄位驗證**：目前資料庫 Schema 是根據 PRD 描述設計的，開發前建議確認 `顧客檔案資料.xlsx` 與 `顧客餐飲消費紀錄.xlsx` 的實際欄位名稱是否與 PRD 完全一致。

## 系統架構與技術棧

- **Backend**: Python (FastAPI)
- **Database**: PostgreSQL (SQLModel/SQLAlchemy)
- **Frontend**: React (TypeScript, Vite, Tailwind CSS, Shadcn/ui)
- **Package Manager**: uv (Backend), npm/pnpm (Frontend)

## 資料庫模型設計 (Schema)

基於需求文檔，主要包含以下兩個核心表格：

### 1. Customers (顧客資料表)
| 欄位名稱 | 類型 | 說明 | 對應 Excel |
| :--- | :--- | :--- | :--- |
| `id` | Integer (PK) | 唯一識別碼 | |
| `name` | String | 顧客姓名 | 姓名 |
| `gender` | String | 性別 | |
| `tier` | String | 會員等級 (鑽石/黃金/一般/沉睡) | |
| `email` | String | 電子郵件 | |
| `source` | String | 來源管道 | |
| `notes` | Text | **特殊備註** (過敏、口味) | |
| `created_at` | DateTime | 建立時間 | |

### 2. Transactions (消費紀錄表)
| 欄位名稱 | 類型 | 說明 | 對應 Excel |
| :--- | :--- | :--- | :--- |
| `id` | Integer (PK) | 唯一識別碼 | |
| `customer_id` | Integer (FK) | 關聯顧客 ID | |
| `visit_date` | Date | 消費日期 | |
| `amount` | Float | 消費金額 | |
| `people_count`| Integer | 人數 | |
| `items` | Json/Text | 點餐內容 | |
| `rating` | Integer | 滿意度 (1-5) | |

## 擬定開發功能模組

### 後端 (Backend) - FastAPI
1. **專案初始化**: 設定 `uv`、`SQLModel`、資料庫連線。
2. **API 開發**:
    - `POST /api/upload`: 支援 Excel/CSV 匯入顧客與交易資料。
    - `GET /api/customers`: 顧客列表 (含搜尋、分頁)。
    - `GET /api/customers/{id}`: 顧客詳細資料 (360 視圖，聚合消費數據)。
    - `GET /api/analysis/sleepers`: 篩選沈睡顧客 (例如 > 30 天未消費)。
3. **資料處理邏輯**:
    - 自動標記「沉睡」狀態。
    - 匯入時自動關聯顧客與交易。

### 前端 (Frontend) - React
1. **Dashboard 首頁**: 系統概覽。
2. **顧客列表頁**:
    - 表格式呈現，支援關鍵字搜尋。
    - 特別標示：針對 `notes` 含有「過敏」、「不吃」的顧客進行 **紅色警示**。
3. **顧客詳情頁 (360 View)**:
    - 顯示基本資料與特殊備註。
    - 統計數據卡片：總消費金額、平均客單價、最近到訪日。
    - 歷史消費列表。
4. **資料匯入頁**: 上傳 Excel 檔案介面。

## 驗證計畫

### 自動化測試
- `pytest` 測試 API 邏輯 (特別是資料匯入與統計計算)。

### 手動驗證
1. **資料匯入驗證**: 使用提供的 Excel 檔案測試匯入功能，確認資料正確寫入資料庫。
2. **警示功能驗證**: 建立一筆備註含「花生過敏」的測試資料，確認前端顯示紅色警示。
3. **RFM 驗證**: 建立一筆超過 30 天未消費的紀錄，確認系統將其標示為「沉睡」。
