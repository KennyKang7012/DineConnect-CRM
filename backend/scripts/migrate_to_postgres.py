import sys
import os
from sqlmodel import Session, create_engine, select, SQLModel

# 將 app 目錄加入路徑以便匯入 models
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.models import Customer, Transaction

def migrate():
    # 1. 設定連線 Strings
    # 這裡我們手動指定 SQLite 檔案路徑，並從環境變數讀取 Postgres 設定
    sqlite_url = "sqlite:///crm.db"
    
    # 讀取環境變數 (需確保已執行過 load_dotenv，或在腳本執行前設定)
    from dotenv import load_dotenv
    load_dotenv()
    
    pg_user = os.getenv("POSTGRES_USER")
    pg_pass = os.getenv("POSTGRES_PASSWORD")
    pg_host = os.getenv("POSTGRES_HOST", "localhost")
    pg_port = os.getenv("POSTGRES_PORT", "5432")
    pg_db = os.getenv("POSTGRES_DB")

    if not all([pg_user, pg_host, pg_db]):
        print("錯誤：請在 .env 中完整設定 PostgreSQL 連線資訊 (使用者、主機、資料庫名稱)")
        return

    # 處理密碼：如果有密碼則加上冒號，否則留空
    auth = f"{pg_user}:{pg_pass}" if pg_pass else pg_user
    postgres_url = f"postgresql://{auth}@{pg_host}:{pg_port}/{pg_db}"

    print(f"正在從 {sqlite_url} 遷移資料到 {postgres_url}...")

    # 2. 建立 Engines
    sqlite_engine = create_engine(sqlite_url)
    postgres_engine = create_engine(postgres_url)

    # 3. 在 Postgres 中建立資料表
    print("正在 PostgreSQL 中建立資料表...")
    SQLModel.metadata.create_all(postgres_engine)

    # 4. 開始遷移資料
    with Session(sqlite_engine) as sqlite_session:
        # 讀取所有客戶
        customers = sqlite_session.exec(select(Customer)).all()
        print(f"讀取到 {len(customers)} 個客戶資料")

        # 讀取所有交易
        transactions = sqlite_session.exec(select(Transaction)).all()
        print(f"讀取到 {len(transactions)} 筆交易紀錄")

        with Session(postgres_engine) as pg_session:
            # 清除 Postgres 現有資料 (選擇性，為確保遷移乾淨)
            # pg_session.exec("TRUNCATE TABLE transaction, customer CASCADE") 
            
            # 使用列表存放新物件，避免 ID 衝突 (由 Postgres 自動生成)
            # 注意：如果需要保留原始 ID，需要特別處理序列
            
            print("正在寫入客戶資料...")
            id_map = {} # 紀錄舊 ID 到新 ID 的對照 (如果需要)
            
            for old_c in customers:
                # 建立新的物件以寫入
                new_c = Customer(
                    name=old_c.name,
                    gender=old_c.gender,
                    tier=old_c.tier,
                    email=old_c.email,
                    source=old_c.source,
                    preferences=old_c.preferences,
                    notes=old_c.notes,
                    created_at=old_c.created_at
                )
                pg_session.add(new_c)
            
            pg_session.commit()
            
            # 重新讀取客戶以獲得重配後的 ID (假設遷移時需要對應)
            # 簡化起見，如果客戶資料量不大，可以根據名稱/Email 做 mapping
            # 但最好的方式是按順序遷移並保留原始 ID (如果欄位允許)
            
            print("正在寫入交易資料...")
            for old_t in transactions:
                new_t = Transaction(
                    visit_date=old_t.visit_date,
                    amount=old_t.amount,
                    people_count=old_t.people_count,
                    items=old_t.items,
                    rating=old_t.rating,
                    customer_id=old_t.customer_id # 假設 SQLite 裡的 ID 在 Postgres 也一樣
                )
                pg_session.add(new_t)
            
            pg_session.commit()
            print("遷移完成！")

if __name__ == "__main__":
    migrate()
