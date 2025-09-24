import React, { Suspense } from 'react';
import { Route, Routes, BrowserRouter, Navigate } from 'react-router-dom';
import { appRoutes, ROUTES_ENUM } from 'constants/routes';
import Layout from 'components/Layout';
import Home from 'containers/Home';
import  './Shell.css'

// import LoginPage from 'containers/Login';

// const Login = React.lazy(() => import('containers/Login'));

const Shell: React.FC = () => {
  console.log('appRoutes:', appRoutes); // Debugging appRoutes
  console.log('ROUTES_ENUM:', ROUTES_ENUM); // Debugging ROUTES_ENUM

  return (
    <div className="shell">
      <Suspense fallback={<div className="loader">Loading...</div>}>
        <BrowserRouter>
          <Routes>
            {/* Login page */}
            {/* <Route
              path={appRoutes[ROUTES_ENUM.LOGIN]}
              element={
                <Layout>
                  <Login />
                </Layout>
              }
            /> */}
            {/* Home route */}
            <Route
              path={appRoutes[ROUTES_ENUM.HOME]}
              element={
                <Layout>
                  <Home />
                </Layout>
              }
            />

            {/* Redirect unmatched URLs to the home page */}
            <Route path="*" element={<Navigate to={appRoutes[ROUTES_ENUM.HOME]} replace />} />
          </Routes>
        </BrowserRouter>
      </Suspense>
    </div>
  );
};

export default React.memo(Shell);