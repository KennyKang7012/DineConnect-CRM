# 智慧餐飲 CRM 系統操作手冊

本文件說明如何啟動與使用餐飲客戶關係管理系統。

## 系統架構
- **Backend**: FastAPI (Port 8000) - 負責資料處理與 API
- **Frontend**: React (Port 5173) - 使用者介面
- **Database**: SQLite (crm.db) - 本地資料庫

## 快速啟動 (Quick Start)

請開啟兩個終端機視窗，分別執行後端與前端：

### 1. 啟動後端 (Backend)
```bash
cd backend
uv run uvicorn app.main:app --reload
```
*確認看到 `Application startup complete` 且運行於 `http://127.0.0.1:8000`*

### 2. 啟動前端 (Frontend)
```bash
cd frontend
npm run dev
```
*瀏覽器將自動開啟 `http://localhost:5173`*

## 功能使用說明

### 1. 資料匯入 (Data Import)
首次使用請至「資料匯入」頁面，依序上傳您的 Excel 檔案：
1. 先上傳 `顧客檔案資料.xlsx` (建立顧客關聯)
2. 再上傳 `顧客餐飲消費紀錄.xlsx` (建立消費紀錄)

### 2. 儀表板 (Dashboard)
- 查看總會員數與增長趨勢。
- **沉睡顧客警示**：系統自動篩選超過 30 天未消費的顧客，方便您進行再行銷。

### 3. 顧客 360 視圖 (Customer 360)
- **食安警示**：若顧客備註包含「過敏」、「不吃」等關鍵字，系統會以**紅色醒目提示**。
- **消費分析**：自動計算累積消費額、平均客單與最近到訪日。
- **交易紀錄**：查看該顧客所有的歷史消費與滿意度評分。

## 🎨 介面優化 (UI/UX Redesign)

本系統進行了全面的視覺升級，旨在提供更專業、直觀的操作體驗：

- **現代化設計語彙**：引入 Inter (內文) 與 Outfit (標題) 字型，優化可讀性與視覺層級。
- **毛玻璃效果 (Glassmorphism)**：在卡片與側邊欄中使用半透明背景與細微投影，營造層次感。
- **色彩系統**：採用更和諧的 Indigo/Slate 數位色盤替代預設色彩。
- **動態回饋**：添加了懸停縮放、平滑過渡等微互動，提升系統回應感。

## 🛠 技術維護記錄

### Tailwind CSS v4 升級與修復
在 2026 年 1 月的調整中，系統已全面遷移至 **Tailwind CSS v4**：
- **插件切換**：改用高效的 `@tailwindcss/vite` 整合，提升編譯速度與穩定性。
- **配置簡化**：移除了舊版的 `tailwind.config.js` 與 `postcss.config.js`，改採 CSS-first 配置。
- **修復記錄**：解決了 PostCSS 啟動錯誤以及 CSS 匯入順序問題 (`@import` 衝突)。

## 常見問題
- **找不到顧客？** 請嘗試使用姓名關鍵字搜尋，或確認是否已完成資料匯入。

## 🧪 驗證流程示範 (Testing Scenario)

請跟隨以下步驟，完整測試系統功能：

### 步驟 1：啟動系統
1. 開啟終端機 A，執行後端：`cd backend && uv run uvicorn app.main:app --reload`
2. 開啟終端機 B，執行前端：`cd frontend && npm run dev`
3. 開啟瀏覽器，進入 `http://localhost:5173`

### 步驟 2：匯入測試資料
1. 點擊左側選單「資料匯入」。
2. **匯入顧客**：點擊按鈕，選擇 `docs/顧客檔案資料.xlsx`，等待出現「成功匯入」訊息。
3. **匯入紀錄**：點擊按鈕，選擇 `docs/顧客餐飲消費紀錄.xlsx`，等待出現「成功匯入」訊息。

### 步驟 3：驗證食安警示 (關鍵功能)
1. 點擊左側選單「顧客列表」。
2. 在搜尋框輸入「陳大山」。
3. **確認驗收點**：列表中應出現陳大山，且「特殊備註」欄位顯示紅色背景的「蠶豆症、不吃蔥」警示。

### 步驟 4：驗證沈睡顧客分析
1. 點擊左側選單「總覽 Dashboard」。
2. 查看「沈睡顧客」卡片，數字應大於 0。
3. 下方「需要關注的沈睡顧客」列表中，應列出超過 30 天未消費的會員。

### 步驟 5：驗證顧客 360 視圖
1. 在「顧客列表」或「Dashboard」點擊任一位顧客的「查看」按鈕。
2. **確認驗收點**：
    - 是否顯示正確的會員等級 (如：鑽石/黃金)。
    - 是否顯示「累積消費」與「平均客單」統計數字。
    - 下方是否列出該顧客的歷史消費明細。

---

## 🛠️ 環境修復紀錄：Uvicorn 啟動失敗 (2026/01)

### 問題背景
系統曾報錯：`error: Failed to spawn: uvicorn (os error 2)`。
這是由於專案目錄重命名或移動（如從 `CRM_System` 改名為 `DineConnect-CRM`）後，Python 虛擬環境 (`.venv`) 中的執行路徑仍然指向舊目錄，導致 Python 直譯器無法找到 `uvicorn` 所致。

### 解決方法
重新同步虛擬環境以更新所有內部路徑：
```bash
cd backend
rm -rf .venv
uv sync
```

---

## 🗄️ 資料庫遷移：SQLite 升級至 PostgreSQL (2026/01)

為了提供更穩定的資料管理與併發處理能力，已將系統開發環境從 SQLite 遷移至 **PostgreSQL**。

### 主要變更
1.  **環境變數管理**：引入 `python-dotenv`，透過 `.env` 檔案管理資料庫連線資訊。
2.  **動態連線邏輯**：更新 `database.py`，優化連線字串建構邏輯，支援空密碼 (macOS/Homebrew) 與動態 `DATABASE_URL`。
3.  **自動遷移工具**：建立 `backend/scripts/migrate_to_postgres.py`，自動從舊的 `crm.db` 將資料同步至新資料庫。

### 驗證
後端啟動時將顯示為連接至 `postgresql://...` 並成功讀取 `pg_catalog.version()`。
目前遷移預設資訊（macOS）：
- **User**: `kennykang`
- **Database**: `dineconnect_crm`
- **Host**: `localhost`

---

## 🐘 PostgreSQL 連線修復：Connection Refused & Stale PID (2026/01)

### 問題背景
後端啟動時報錯 `psycopg2.OperationalError: connection to server at "localhost"... Connection refused`。
檢查發現 Homebrew 服務 `postgresql@14` 處於 `error` 狀態，且無法透過正常的 `restart` 指令修復。

### 診斷與根本原因
- **偵測結果**：手動檢查資料庫目錄 `/usr/local/var/postgresql@14/` 時，發現 `postmaster.pid` 文件仍然存在。
- **根本原因**：PostgreSQL 曾異常關閉，導致該 PID 文件未被清除。由於該文件鎖定了資料庫目錄，Homebrew 服務在啟動時會認為另一個進程正在運行而失敗，最終導致連線被拒絕。

### 解決方法
1. **停止服務**：`brew services stop postgresql@14`
2. **清除鎖定**：手動刪除殘留文件 `rm -f /usr/local/var/postgresql@14/postmaster.pid`
3. **重啟服務**：`brew services start postgresql@14`
4. **驗證連線**：重啟後 Uvicorn 成功連接，且 `SQLModel` 完成資料表初始化日誌。

---

## 🚀 Zeabur 部署優化：前後端整合與 Docker 化 (2026/01)

### 問題背景
在 Zeabur 部署時遇到「健康檢查超時 (Health Check Timeout)」，原因是專案結構導致 Zeabur 誤判服務類型，且未能正確綁定雲端動態埠口。

### 解決方法
1. **後端整合靜態檔案**：修改 `backend/app/main.py`，使用 `fastapi.staticfiles` 掛載前端編譯後的 `dist` 目錄。
2. **多階段建構 Dockerfile**：
   - 第一階段使用 `node` 編譯 React 前端。
   - 第二階段使用 `python` 執行 FastAPI，並將前端產物納入鏡像中，實現單一容器整合部署。
3. **明確配置**：新增 `zeabur.json` 設定動態埠口與生產環境的健康檢查路徑 (`/api/customers`)。
4. **驅動程式修正**：將 Zeabur 環境變數中的 `DATABASE_URL` 前綴從 `postgresql://` 改為 `postgresql+psycopg2://`，確保 SQLAlchemy 明確使用正確的驅動程式與雲端 PostgreSQL 溝通。

### 部署注意事項 (Zeabur)
- **環境變數**：請在 Zeabur 控制台的服務設定中，將 `DATABASE_URL` 設定為您 Zeabur PostgreSQL 提供的連線字串。推薦格式：`postgresql+psycopg2://<user>:<password>@<host>:<port>/<db>`。
- **建構選擇**：Zeabur 會自動偵測到根目錄的 `Dockerfile` 並進行建構。

---

## 🧠 學習筆記：Zeabur 雲端部署核心知識點

為了讓日後開發與部署更順利，以下整理了本次部署中的關鍵技術點：

### 1. 單一倉庫 (Monorepo) 的整合策略
當一個專案同時包含 `frontend` 與 `backend` 時，最佳部署方式是**「在後端託管前端」**：
- **開發時**：前後端獨立運作，方便開發與熱更新。
- **部署時**：
  - 先編譯前端 (`npm run build`) 產生 `dist` 資料夾。
  - 在後端（FastAPI）掛載 `StaticFiles`，將根目錄 `/` 指向 `dist`。
  - 優點：節省雲端資源（只需啟動一個服務），且解決跨域 (CORS) 問題。

### 2. 多階段 Docker 建構 (Multi-stage Build)
在 `Dockerfile` 中分層處理：
- **階段一 (Node)**：專門用來處理前端打包，打包完後我們只拿走 `dist`，不留下龐大的 `node_modules`。
- **階段二 (Python)**：安裝後端依賴，並將階段一的成果「收納」進來。
- **知識點**：這能極大化縮小最終成品的大小，讓部署更快。

### 3. 動態埠口綁定 (Port Binding)
雲端平台（如 Zeabur）通常會動態分配一個埠口給您的服務。
- **錯誤做法**：在代碼中死寫 `port=8000`。
- **正確做法**：使用 `os.getenv("PORT", 8080)`，並在啟動指令中使用 `${PORT}` 變數。
- **配置**：在 `zeabur.json` 中明確指定 `port: 8080`（作為內部與平台溝通的基準）。

### 4. 雲端資料庫與環境變數對接
- **DATABASE_URL**：是雲端服務的「通訊協議」。
- **自動化**：我們在 `database.py` 中寫了優先讀取 `DATABASE_URL` 的邏輯，這使得同份程式碼能自動在本地（使用 PostgreSQL@14）與雲端（使用 Zeabur DB）之間切換，無需修改代碼。
- **驅動程式提示**：在 SQLAlchemy 中使用 PostgreSQL 時，建議連線字串使用 `postgresql+psycopg2://` 前綴，這能明確指定使用 `psycopg2` 驅動，避免部分環境報錯。

### 5. 健康檢查 (Health Check)
Zeabur 會持續「撥打電話」給您的服務，確認它還活著。
- **關鍵**：健康檢查的路徑（如 `/api/customers`）必須是確定啟動後就能訪問的，否則平台會誤判服務當機而強制重啟。

---

## 📧 電郵行銷功能 (Email Marketing) (2026/01)

本系統整合了 **Resend** 郵件服務，讓您能針對特定客群發送個人化郵件。

### 1. 功能亮點
- **個人化標籤**：主旨與內容均支援 `{{ name }}` 標籤，發送時自動替換為客戶姓名。
- **HTML 支援**：可直接編寫 HTML 代碼（如 `<h1>`, `<b>`, 連結）來設計美觀的電郵。
- **手動測試模式**：專為開發環境設計，可直接輸入指定的 Email（如您的 Gmail），繞過資料庫中的假資料。
- **背景發送**：郵件發送作業在後端非同步執行，不會阻塞網頁操作。

### 2. 環境設定 (.env)
需在 `backend/.env` 中配置以下變數：
- `RESEND_API_KEY`: 來自 [Resend Dashboard](https://resend.com/api-keys) 的密鑰。
- `EMAIL_FROM_ADDRESS`: 設定發信人。在完成網域驗證前，請使用 `onboarding@resend.dev`。

### 3. 測試流程 (手動模式)
1. 點擊「**電郵行銷**」->「**建立新活動**」。
2. **目標客群**選擇「**手動測試**」。
3. **測試收件人 Email** 輸入您的個人信箱。
4. 儲存草稿後點擊「**執行發送**」。
5. **預期結果**：您的信箱會收到一封經過標籤替換（如：您好 測試對象！）的格式化郵件。

> [!IMPORTANT]
> **Resend 免費帳號限制**：
> - 未驗證網域前，發信人必須是 `onboarding@resend.dev`。
> - 未驗證網域前，收信人只能是您當初註冊 Resend 的那個信箱。
> - **正式發信設定**：請參考詳細的 [網域驗證與發信設定手冊](file:///Users/kennykang/Desktop/VibeProj/Anti/DineConnect-CRM/docs/domain_verification_guide.md)。

---

## 🛠️ 生產環境問題修復：Zeabur 背景任務失敗 (2026/01)

### 問題背景
在 Zeabur 部署後，點擊發送郵件時日誌出現連線錯誤，且狀態立即變更為「發送失敗」。

### 根本原因
1. **Session 生命週期衝突**：原本背景任務共享了 API 請求的 `db_session`，當 API 回傳回應後連線即關閉，導致背景發信程式報錯。
2. **頻率限制 (Rate Limit)**：Resend 免費版每秒僅限 2 封請求，原始程式發送過快導致請求被伺服器拒絕。

### 解決方案
1. **獨立連線管理**：修改 `backend/app/routers/marketing.py`，讓 `send_bulk_emails` 背景任務自行建立與關閉資料庫連線。
2. **加入發送間隔**：在發信迴圈中加入 `time.sleep(0.6)`，確保每秒發送數維持在安全範圍內。
