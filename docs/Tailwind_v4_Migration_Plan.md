# 計畫：修復 Tailwind v4 PostCSS 錯誤

使用者目前遇到一個錯誤：Tailwind CSS v4 被錯誤地直接當作 PostCSS 插件使用，或者配置發生衝突。Tailwind v4 建議在 Vite 專案中使用 `@tailwindcss/vite`，或在 PostCSS 專案中使用 `@tailwindcss/postcss`。此外，它現在會自動處理前綴（不再需要 `autoprefixer`）。

## 建議變更

### 配置清理

#### [postcss.config.js](file:///Users/kennykang/Desktop/VibeProj/Anti/CRM_System/frontend/postcss.config.js)
- 簡化為僅使用 `@tailwindcss/postcss`。
- 或者，若切換到 Vite 插件模式，則直接移除此檔案。

#### [tailwind.config.js](file:///Users/kennykang/Desktop/VibeProj/Anti/CRM_System/frontend/tailwind.config.js)
- [刪除] 或將內容移至 `index.css` 的 CSS 變數中。Tailwind v4 採用「CSS 優先」的配置方式。

#### [vite.config.ts](file:///Users/kennykang/Desktop/VibeProj/Anti/CRM_System/frontend/vite.config.ts)
- 若已安裝或可用，請加入 `@tailwindcss/vite` 插件。

## 逐步實作流程

1. **研究與實驗**：
    - 嘗試透過移除 `autoprefixer` 並簡化 `postcss.config.js` 來修復目前的 PostCSS 配置。
    - 若失敗，則安裝 `@tailwindcss/vite` 並更新 `vite.config.ts`。

2. **更新 index.css**：
    - 確保其使用 v4 新的 `@import "tailwindcss";` 語法（目前已完成）。

3. **驗證**：
    - 執行 `npm run dev` 並確認錯誤是否依然存在。

## 驗證計畫

### 手動驗證
- 在 frontend 目錄中執行 `npm run dev`。
- 檢查控制台與瀏覽器是否仍出現回報的錯誤。
- 驗證 UI 中的 Tailwind 樣式（例如 `bg-[#f8fafc]`、`text-slate-900`）是否已正確套用。
