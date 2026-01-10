# 🌐 Resend 網域驗證與正式發信設定手冊

本手冊將引導您完成網域（Domain）的申請與驗證，讓您的 DineConnect-CRM 可以使用專業的自定義郵件地址（例如 `service@yourdomain.com`）正式發信給所有客戶。

---

## 步驟 1：申請網域 (Purchase a Domain)

若您尚未擁有網域，需先透過註冊商購買。

### 推薦註冊商：
*   **Cloudflare** (強烈推薦)：價格最透明，DNS 生效速度極快，管理介面優良。
*   **Gandi.net**：介面簡潔，支援繁體中文，口碑穩定。
*   **Namecheap**：常有特價活動，適合預算有限的開發者。

### 操作建議：
1. 搜尋您想要的網域（如 `dineconnect-app.com` 或 `myrestaurant.tw`）。
2. 完成購買後，進入該網域的 **DNS 管理 (DNS Management)** 頁面備用。

---

## 步驟 2：在 Resend 新增網域

1. 登入您的 [Resend 控制台](https://resend.com/domains)。
2. 點擊 **"Add Domain"**。
3. 輸入您購買的網域（例如 `yourdomain.com`）。
4. 選擇您的伺服器區域（Region），一般選擇 **North Virginia (us-east-1)** 即可。
5. 點擊 **"Add"**。

---

## 步驟 3：設定 DNS 紀錄 (關鍵步驟)

新增網域後，Resend 會列出幾組必須新增到網域註冊商的紀錄。

### 您會看到的紀錄類型：
*   **MX**：用於宣告郵件收發伺服器。
*   **SPF (TXT)**：驗證發信來源合法，防止被當成垃圾信。
*   **DKIM (CNAME)**：電子簽章，確保信件內容未被篡改。

### 操作方法：
1. 前往您的**網域註冊商 DNS 後台**。
2. 點擊 **"Add Record"**，依照 Resend 提供的表格逐一複製：
    *   **Type**: 紀錄類型 (MX/TXT/CNAME)
    *   **Name / Host**: 紀錄名稱 (通常是 `resend._domainkey` 等)
    *   **Value / Value**: 紀錄內容
3. 儲存所有紀錄。

> [!NOTE]
> DNS 紀錄生效（TTL）通常需要 **15 分鐘至 2 小時**，請耐心等候。

---

## 步驟 4：執行驗證

1. 回到 Resend 的 Domains 頁面。
2. 點擊該網域旁的 **"Verify"**。
3. 若所有紀錄正確，狀態會變更為綠色的 **"Verified"**。

---

## 步驟 5：更新 DineConnect-CRM 設定

一旦網域驗證成功，您就可以擺脫 `onboarding@resend.dev` 的限制了！

### 1. 修改環境變數
請進入 **Zeabur 控制台**，將環境變數更新為您的專屬信箱：

| 變數名稱 (Key) | 修改後的數值 (Value) |
| :--- | :--- |
| `EMAIL_FROM_ADDRESS` | `您想要的名稱@您的網域.com` |

*例如：`service@dineconnect-app.com`*

### 2. 重要提醒
*   **解鎖所有客群**：現在您可以選擇「目標客群：所有客戶」進行群發了。
*   **發信頻率**：Resend 免費版有每秒 2 封的限制，系統已內建自動延遲功能，請放心使用。
*   **正式上線**：此時寄出的郵件，收件人看到的寄件者將會是您的專業品牌名稱，且不再會標註為「測試郵件」。

---

## 常見問題 (QA)

**Q：為什麼我設定了 DNS 卻驗證失敗？**
A：請檢查「主機名稱 (Host/Name)」是否有多餘的域名。例如部分註冊商會自動帶入網域，您只需填寫 `resend._domainkey` 而非 `resend._domainkey.yourdomain.com`。

**Q：如果不買網域，可以寄給真實客戶嗎？**
A：不行。為了防止垃圾郵件濫發，Resend (以及所有正規郵件服務) 都強制要求必須擁有網域所有權證明才能發信給陌生人。
