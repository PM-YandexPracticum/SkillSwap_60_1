import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { ROUTES } from '@/shared/lib/constants';
import { Header } from '@/wigets/Header';
import { Footer } from '@/wigets/Footer';

// Lazy-загрузка страниц — каждая страница грузится только при переходе на неё
const CatalogPage = lazy(() => import('@/pages/CatalogPage'));
const AllSkillsPage = lazy(() => import('@/pages/AllSkillsPage'));
const SkillPage = lazy(() => import('@/pages/SkillPage'));
const ProfilePage = lazy(() => import('@/pages/ProfilePage'));
const FavoritesPage = lazy(() => import('@/pages/FavoritesPage'));
const CreateSkillPage = lazy(() => import('@/pages/CreateSkillPage'));
const LoginPage = lazy(() => import('@/pages/LoginPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));
const SkillsList = lazy(() => import('@/pages/AllSkillsPage/SkillsList'));

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <>
              <Header
                skillsContent={
                  <Suspense fallback={<div>Загрузка...</div>}>
                    <SkillsList />
                  </Suspense>
                }
              />
              <Suspense fallback={<div>Загрузка...</div>}>
                <Outlet />
              </Suspense>
              <Footer />
            </>
          }
        >
          <Route path={ROUTES.HOME} element={<CatalogPage />} />
          <Route path={ROUTES.SKILLS_ALL} element={<AllSkillsPage />} />
          <Route path={ROUTES.SKILL} element={<SkillPage />} />
          <Route path={ROUTES.FAVORITES} element={<FavoritesPage />} />
          <Route path={ROUTES.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.REGISTER} element={<LoginPage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />

          {/* Защищённые маршруты — добавь PrivateRoute обёртку */}
          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
          <Route path={ROUTES.CREATE} element={<CreateSkillPage />} />

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
