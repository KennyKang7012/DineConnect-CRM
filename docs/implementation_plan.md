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

---

# 🚀 系統維護與 UI/UX 優化擴充計畫 (2026/01)

## 專案目標 (2026/01)
本補強計畫旨在將「食客 CRM」系統的前端介面進行現代化升級，並將技術底層遷移至 Tailwind CSS v4，以提升開發效率與使用者體驗。

## 實作階段

### 第一階段：技術底層升級 (Tailwind v4)
- **環境遷移**：從 PostCSS 模式遷移至官方 `@tailwindcss/vite` 插件模式。
- **配置簡化**：移除 `tailwind.config.js` 與 `postcss.config.js`，實施 CSS-first 配置策略。
- **效能優化**：利用 v4 的新引擎縮短編譯時間（Lightning CSS 驅動）。

### 第二階段：UI/UX 深度優化
- **設計系統建立**：
  - 字體：Inter (Sans) 與 Outfit (Display)。
  - 色彩：以 indigo-600 為主色，搭配 slate-50 漸層背景。
- **佈局重構**：
  - 更新側邊欄為毛玻璃效果 (Glassmorphism)。
  - 統一標頭 (Header) 與導航組件。
- **頁面升級**：
  - **Dashboard**：導入數值趨勢卡片與數據可視化。
  - **顧客列表**：開發具備食安警示（紅色高亮）與狀態標籤的列表。
  - **顧客 360**：實現資訊層級分明的資訊整合視窗。

### 第三階段：互動性強化
- **微動畫**：使用 `transition` 與 `hover` 縮放效果。
- **動態回饋**：API 請求加載狀態與成功/錯誤提示。

## 驗證標準
1. 伺服器啟動無報錯，無 CSS 匯入順序問題。
2. 所有頁面在主流瀏覽器中顯示符合現代化審美。
3. 食客過敏備註需能正確觸發高亮警示。

---

# 🗃️ 資料庫遷移計畫：SQLite 遷移至 PostgreSQL (2026/01)

## 遷移目標
將現有架構升級為更具擴展性的 PostgreSQL 環境，以支援高併發與更嚴謹的資料關聯。

## 技術變動
- **連線庫**：安裝 `python-dotenv` 管理機敏資訊。
- **驅動程式**：維持 `psycopg2-binary` 需求。
- **連線策略**：優先檢查 `DATABASE_URL` 环境变量，支援雲端部署。

## 遷移步驟 (執行流程)
1. **建立範本**：提供 `.env.example` 規格。
2. **重構邏輯**：修改 `backend/app/database.py` 支援環境變數切換。
3. **資料映射**：
    - 撰寫 `migrate_to_postgres.py` 腳本。
    - 流程：從 SQLite 讀取 (Customer -> Transaction) -> 建立 Postgres 表格 -> 批次寫入新庫。
4. **驗證**：檢查主鍵序列與外鍵關聯完整性。

---

# 🚀 Zeabur 部署優化實作計畫 (2026/01)

## 專案目標
解決單一倉庫 (Monorepo) 在 Zeabur 上的識別問題與健康檢查超時，實現前後端整合部署。

## 關鍵變更
1.  **整合靜態檔案**：在 `backend/app/main.py` 掛載前端 `dist`。
2.  **多階段 Docker 定義**：
    - **Step 1**: Node.js 編譯前端產物。
    - **Step 2**: Python 安裝依賴並封裝產物。
3.  **配置生產環境**：透過 `zeabur.json` 強制指定 `PORT` 與 `/api/customers` 健康檢查。

## 驗證
- 確認容器日誌顯示 `Uvicorn running on 0.0.0.0:8080` (由 Zeabur 動態決定)。

---

# 📧 電郵行銷功能實作計畫 (2026/01)

## 專案目標
本功能旨在讓餐廳管理人員能夠針對特定節日、促銷活動或優惠券發放，向客戶發送電子郵件，以提高客戶回訪率與品牌忠誠度。

## 功能需求

### 1. 後端功能 (Backend)
*   **郵件發送服務整合**：整合電子郵件發送服務（建議使用 Resend 或 SendGrid，需透過環境變數配置 API Key）。
*   **郵件範本管理**： 
    *   支援基礎的 HTML 郵件範本。
    *   範本中可包含動態標記（例如：`{{ name }}`）以自動帶入客戶名稱。
*   **批次發送 API**： 
    *   能夠根據客戶分級 (Tier) 或篩選條件批次發送郵件。
    *   紀錄郵件發送狀態（成功/失敗）。
*   **環境變數配置**： 
    *   `EMAIL_SERVICE_API_KEY`: 郵件服務金鑰。
    *   `EMAIL_FROM_ADDRESS`: 發件人郵件地址。

### 2. 前端功能 (Frontend)
*   **行銷活動頁面 (Marketing Page)**：
    *   新增導覽列項目「電郵行銷」。
    *   **郵件編輯器**：提供簡單的介面輸入郵件主旨 (Subject) 與內容 (Body)。
    *   **對象篩選**：提供下拉選單選擇發送對象（例如：所有客戶、尊榮客戶、一般客戶等）。
    *   **預覽功能**：發送前可預覽郵件內容。
    *   **發送紀錄**：顯示歷史發送紀錄與結果。

## 技術規格
*   **Backend**: Python FastAPI, SQLModel (PostgreSQL).
*   **Email Engine**: Resend (Python SDK) 或 SMTP.
*   **Frontend**: React, Tailwind CSS.

## 資料模型變更 (New)
*   **EmailCampaign**: 
    *   `id`: 主鍵
    *   `subject`: 郵件主旨
    *   `content`: 郵件內容 (HTML)
    *   `target_tier`: 目標客群
    *   `sent_at`: 發送時間
    *   `status`: 狀態 (Draft/Sent/Failed)

## 實作階段
1.  **第一階段**：後端整合郵件發送 API 並建立基礎 API 介面。
2.  **第二階段**：建立 `EmailCampaign` 資料模型與資料庫遷移。
3.  **第三階段**：前端實作發送介面與範本預覽。
4.  **第四階段**：整合測試並部署至 Zeabur。

> [!IMPORTANT]
> 開發前需先註冊 [Resend](https://resend.com/) 或類似服務帳號取得 API Key，並配置於 Zeabur 環境變數。
