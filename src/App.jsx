
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import AppLayout from './layout/AppLayout';
import Dashboard from './pages/Dashboard/Dashboard';
import Attendants from './pages/Attendants/Attendants';
import Flights from './pages/Flights/Flights';
import Incidents from './pages/Incidents/Incidents';

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />

            <Route path="/attendants" element={<Attendants />} />

            <Route path="/flights" element={<Flights />} />

            <Route path="/incidents" element={<Incidents />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
