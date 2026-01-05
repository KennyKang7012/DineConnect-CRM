export interface Transaction {
    id: number;
    customer_id: number;
    visit_date: string;
    amount: number;
    people_count: number;
    items: string;
    rating: number;
}

export interface Customer {
    id: number;
    name: string;
    gender?: string;
    tier?: string;
    email?: string;
    source?: string;
    preferences?: string;
    notes?: string;
    created_at: string;
}

export interface CustomerStats {
    total_spent: number;
    visit_count: number;
    avg_spent: number;
    last_visit: string | null;
}

export interface CustomerDetail {
    customer: Customer;
    stats: CustomerStats;
    transactions: Transaction[];
}
