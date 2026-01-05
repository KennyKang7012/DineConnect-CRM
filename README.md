# 智慧餐飲 CRM 系統 (Smart Dining CRM)

這是一個專為餐飲業設計的客戶關係管理系統，旨在整合顧客資料與消費紀錄，提供精準的行銷分析與食安警示功能。

## 🌟 核心功能

- **顧客 360 度視圖**：整合基本資料、歷史消費、口味偏好與特殊備註（如過敏原）。
- **食安警示系統**：自動偵測並以**紅色醒目提示**顧客的過敏原（如花生、海鮮）或飲食禁忌。
- **RFM 沈睡分析**：自動篩選超過 30 天未到訪的顧客，協助進行喚醒行銷。
- **資料匯入中心**：支援既有 Excel 顧客資料與消費紀錄的批次匯入。
- **儀表板 (Dashboard)**：即時顯示總會員數與需要關注的沈睡顧客。

## 🛠 技術架構

- **前端 (Frontend)**: React, TypeScript, Tailwind CSS, Vite
- **後端 (Backend)**: Python, FastAPI, SQLModel
- **資料庫 (Database)**: SQLite (開發測試用) / PostgreSQL (生產環境與規劃中)
- **套件管理**: uv (Python), npm (Node.js)

## 🚀 快速開始 (Quick Start)

請依照以下步驟啟動專案：

### 1. 環境準備
確保您的系統已安裝：
- Python 3.10+
- Node.js 16+
- uv (Python套件管理器)

### 2. 啟動後端伺服器 (Backend)
```bash
cd backend
# 安裝依賴並啟動
uv run uvicorn app.main:app --reload
```
後端將運行於：`http://127.0.0.1:8000`

### 3. 啟動前端開發伺服器 (Frontend)
```bash
cd frontend
# 安裝依賴
npm install
# 啟動開發伺服器
npm run dev
```
前端將運行於：`http://localhost:5173`

## 📁 專案結構

```
CRM_System/
├── backend/            # FastAPI 後端專案
│   ├── app/            # 應用程式源碼 (Models, Routers)
│   └── ...
├── frontend/           # React 前端專案
│   ├── src/            # 前端源碼 (Components, Pages)
│   └── ...
├── docs/               # 開發文件與操作手冊
│   ├── implementation_plan.md
│   ├── task.md
│   └── walkthrough.md
├── README.md           # 專案說明文件
└── ...
```

## 📚 詳細文件

更多詳細資訊請參考 `docs` 資料夾：
- [操作手冊 (Walkthrough)](docs/walkthrough.md)
- [實作計畫 (Implementation Plan)](docs/implementation_plan.md)
- [任務清單 (Task List)](docs/task.md)

## License
MIT
