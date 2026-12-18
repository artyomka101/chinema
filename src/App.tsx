import { Routes, Route } from 'react-router';
import { BookingForm } from './components/booking/BookingForm';
import { BookingCompletedPage } from "./pages/BookingCompletedPage";

export function App() {
  return (
    <Routes>
      <Route path="/" element={<BookingForm />} />
      <Route path="/booking/completed" element={<BookingCompletedPage />} />
    </Routes>
  );
}

export default App;
