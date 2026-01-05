import httpx
import time
import os

BASE_URL = "http://127.0.0.1:8000"

def wait_for_server():
    print("Waiting for server...")
    for _ in range(10):
        try:
            httpx.get(BASE_URL)
            print("Server is up!")
            return True
        except:
            time.sleep(1)
    return False

def test_import():
    if not wait_for_server():
        print("Server failed to start")
        return

    # Upload Customers
    print("\nUploading Customers...")
    files = {'file': open('../docs/顧客檔案資料.xlsx', 'rb')}
    r = httpx.post(f"{BASE_URL}/api/upload/customers", files=files)
    print(r.status_code, r.json())
    
    # Upload Transactions
    print("\nUploading Transactions...")
    files = {'file': open('../docs/顧客餐飲消費紀錄.xlsx', 'rb')}
    r = httpx.post(f"{BASE_URL}/api/upload/transactions", files=files)
    print(r.status_code, r.json())
    
    # Verify Data
    print("\nVerifying Customers...")
    r = httpx.get(f"{BASE_URL}/api/customers")
    customers = r.json()
    print(f"Total customers: {len(customers)}")
    if len(customers) > 0:
        print(f"Sample customer: {customers[0]['name']}")
        
        # Verify Detail
        cid = customers[0]['id']
        r = httpx.get(f"{BASE_URL}/api/customers/{cid}")
        print("Customer Detail:", r.json())

if __name__ == "__main__":
    test_import()
