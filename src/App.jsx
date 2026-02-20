import { Navigate, Route, Routes } from 'react-router-dom';
import { PageShell } from '@/components/PageShell';
import { ExpertListingPage } from '@/pages/ExpertListingPage';
import { ExpertDetailPage } from '@/pages/ExpertDetailPage';
import { BookingPage } from '@/pages/BookingPage';
import { MyBookingsPage } from '@/pages/MyBookingsPage';

function App() {
  return (
    <PageShell>
      <Routes>
        <Route path="/" element={<ExpertListingPage />} />
        <Route path="/experts/:id" element={<ExpertDetailPage />} />
        <Route path="/experts/:id/book" element={<BookingPage />} />
        <Route path="/my-bookings" element={<MyBookingsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </PageShell>
  );
}

export default App;
