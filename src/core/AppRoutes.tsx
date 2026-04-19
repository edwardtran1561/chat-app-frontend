import { Routes, Route } from 'react-router';
import BaseLayout from '@/components/layouts/BaseLayout';
import AuthLayout from '@/components/layouts/AuthLayout';
import MainPage from '@/pages/MainPage';
import LoginPage from '@/features/auth/pages/LoginPage';
import RegisterPage from '@/features/auth/pages/RegisterPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<BaseLayout />}>
        <Route index element={<MainPage />} />
      </Route>
      <Route path='auth'>
        <Route element={<AuthLayout />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default AppRoutes; 
