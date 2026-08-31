import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import { RootLayout } from './RootLayout';
import { RouteError } from './RouteError';
import { NotFound } from './NotFound';
import { LandingPage } from '@/features/landing/LandingPage';
import { AboutPage } from '@/features/landing/AboutPage';
import { DemoPage } from '@/features/demo/DemoPage';
import { IntakePage } from '@/features/intake/IntakePage';
import { RunPage } from '@/features/run/RunPage';
import { PlanPage } from '@/features/plan/PlanPage';
import { EvaluationPage } from '@/features/evaluation/EvaluationPage';

export const routes: RouteObject[] = [{
  element: <RootLayout />,
  errorElement: <RouteError />,
  children: [
    { path: '/', element: <LandingPage /> },
    { path: '/demo', element: <DemoPage /> },
    { path: '/plan/new', element: <IntakePage /> },
    { path: '/run/:runId', element: <RunPage /> },
    { path: '/plans/:planId', element: <PlanPage /> },
    { path: '/evaluation', element: <EvaluationPage /> },
    { path: '/about', element: <AboutPage /> },
    { path: '*', element: <NotFound /> },
  ],
}];

export const router: ReturnType<typeof createBrowserRouter> = createBrowserRouter(routes);
