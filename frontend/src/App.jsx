import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Toast from './components/ui/Toast';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import MentalHealth from './pages/MentalHealth';
import Therapy from './pages/Therapy';
import SupportGroups from './pages/SupportGroups';
import CharacterDecode from './pages/CharacterDecode';
import SelfHealing from './pages/SelfHealing';
import { useAuthStore } from './store/authStore';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

/** Protected route — redirects to /auth if not logged in */
function PrivateRoute({ children }) {
  const { user } = useAuthStore();
  if (!user) return <Navigate to="/auth" replace />;
  return children;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Toast />
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/auth" element={<Login />} />

          {/* Feature Pages — public access (personalized if logged in) */}
          <Route path="/feature/mental-health" element={<MentalHealth />} />
          <Route path="/feature/therapy" element={<Therapy />} />
          <Route path="/feature/support-groups" element={<SupportGroups />} />
          <Route path="/feature/character" element={<CharacterDecode />} />
          <Route path="/feature/self-healing" element={<SelfHealing />} />

          {/* Protected */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}
