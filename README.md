# 智慧餐飲 CRM 系統 (DineConnect CRM)

這是一個專為餐飲業設計的客戶關係管理系統，旨在整合顧客資料與消費紀錄，提供精準的行銷分析與食安警示功能。系統現已支援全自動化雲端部署。

## 🌟 核心功能

- **顧客 360 度視圖**：整合基本資料、歷史消費、口味偏好與特殊備註（如過敏原）。
- **食安警示系統**：自動偵測並以**紅色醒目提示**顧客的過敏原（如花生、海鮮）或飲食禁忌。
- **RFM 沈睡分析**：自動篩選超過 30 天未到訪的顧客，協助進行喚醒行銷。
- **資料匯入中心**：支援既有 Excel 顧客資料與消費紀錄的批次匯入。
- **儀表板 (Dashboard)**：即時顯示總會員數與需要關注的沈睡顧客。

## 🛠 技術架構

- **前端 (Frontend)**: React 19, TypeScript, Tailwind CSS v4, Vite
- **後端 (Backend)**: Python, FastAPI, SQLModel
- **資料庫 (Database)**: PostgreSQL (主選) / SQLite
- **容器化**: Docker (多階段建構)
- **部署平台**: Zeabur (支援 CI/CD)

## 🚀 快速開始 (Quick Start)

### 1. 本地開發環境
確保您的系統已安裝 Python 3.11+、Node.js 20+ 以及 [uv](https://github.com/astral-sh/uv)。

#### 後端啟動
```bash
cd backend
uv run uvicorn app.main:app --reload
```
*預設使用本地 PostgreSQL，請確保 `.env` 已設定正確。*

#### 前端啟動
```bash
cd frontend
npm install
npm run dev
```

### 2. 雲端部署 (Zeabur)
本專案已針對 Zeabur 進行優化，支援一鍵 Docker 部署：
1. 在 Zeabur 建立一個新服務並連結此 GitHub 倉庫。
2. 在 Zeabur 建立 **PostgreSQL** 服務。
3. 為您的 API 服務設定環境變數 `DATABASE_URL`，格式為：
   `postgresql+psycopg2://<user>:<password>@<host>:<port>/<db>`
4. Zeabur 會自動識別根目錄的 `Dockerfile` 並進行建構。

## 📁 專案結構

```
DineConnect-CRM/
├── backend/            # FastAPI 後端
├── frontend/           # React 前端
├── docs/               # 開發文件、任務清單與修復紀錄
├── Dockerfile          # 多階段建構部署檔案
├── zeabur.json         # Zeabur 部署設定
└── README.md           # 專案說明文件
```

## 📚 詳細文件

更多詳細資訊請參考 `docs` 資料夾：
- [操作與修復手冊 (Walkthrough)](docs/walkthrough.md)
- [最新任務進度 (Task List)](docs/task.md)
- [系統架構計畫 (Implementation Plan)](docs/implementation_plan.md)

## License
MIT
