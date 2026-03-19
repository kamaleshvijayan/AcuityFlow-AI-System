import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { PatientRegistration } from './pages/PatientRegistration';
import { QueueDisplay } from './pages/QueueDisplay';
import { BedManagement } from './pages/BedManagement';
import { AdminDashboard } from './pages/AdminDashboard';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout><Home /></Layout>,
  },
  {
    path: '/register',
    element: <Layout><PatientRegistration /></Layout>,
  },
  {
    path: '/queue',
    element: <Layout><QueueDisplay /></Layout>,
  },
  {
    path: '/beds',
    element: <Layout><BedManagement /></Layout>,
  },
  {
    path: '/dashboard',
    element: <Layout><AdminDashboard /></Layout>,
  },
  {
    path: '*',
    element: <Layout><NotFound /></Layout>,
  },
]);
