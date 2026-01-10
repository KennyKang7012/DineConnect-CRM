import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from '@/components/Layout';
import { DataImport } from '@/pages/DataImport';
import { CustomerList } from '@/pages/CustomerList';
import { Dashboard } from '@/pages/Dashboard';
import { CustomerDetail } from '@/pages/CustomerDetail';
import { Marketing } from '@/pages/Marketing';

function App() {
    return (
        <BrowserRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/customers" element={<CustomerList />} />
                    <Route path="/customers/:id" element={<CustomerDetail />} />
                    <Route path="/marketing" element={<Marketing />} />
                    <Route path="/import" element={<DataImport />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
}

export default App;
