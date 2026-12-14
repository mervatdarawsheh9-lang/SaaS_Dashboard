import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { HrStoreProvider } from './contexts/HrStore';
import { RecruitmentProvider } from './contexts/RecruitmentStore';
import { AppShell } from './components/layout/AppShell';
import { RecruitmentPage } from './pages/Recruitment';
import { JobFormPage } from './pages/JobForm';
import { CandidatesPage } from './pages/Candidates';
import { DashboardPage } from './pages/Dashboard';
import { AttentionCenterPage } from './pages/AttentionCenter';
import { EmployeesPage } from './pages/Employees';
import { EmployeeProfilePage } from './pages/EmployeeProfile';
import { EmployeeFormPage } from './pages/EmployeeForm';
import { OrgChartPage } from './pages/OrgChart';
import { OnboardingPage } from './pages/Onboarding';
import { ProbationPage } from './pages/Probation';
import { AttendancePage } from './pages/Attendance';
import { LeavePage } from './pages/Leave';
import { PayrollPage } from './pages/Payroll';
import { DocumentsPage } from './pages/Documents';
import { PerformancePage } from './pages/Performance';
import { TrainingPage } from './pages/Training';
import { SuccessionPage } from './pages/Succession';
import { MarketplacePage } from './pages/Marketplace';
import { TeamHealthPage } from './pages/TeamHealth';
import { LocationsPage } from './pages/Locations';
import { SimulatorPage } from './pages/Simulator';
import { ReportsPage } from './pages/Reports';
import { ActivityLogPage } from './pages/ActivityLog';
import { SettingsPage } from './pages/Settings';

export function App() {
  return (
    <HrStoreProvider>
      <RecruitmentProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/attention" element={<AttentionCenterPage />} />
            <Route path="/employees" element={<EmployeesPage />} />
            <Route path="/employees/new" element={<EmployeeFormPage />} />
            <Route path="/employees/:id" element={<EmployeeProfilePage />} />
            <Route path="/employees/:id/edit" element={<EmployeeFormPage />} />
            <Route path="/recruitment" element={<RecruitmentPage />} />
            <Route path="/recruitment/jobs/new" element={<JobFormPage />} />
            <Route path="/recruitment/jobs/:id/edit" element={<JobFormPage />} />
            <Route path="/recruitment/candidates" element={<CandidatesPage />} />
            <Route path="/org" element={<OrgChartPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/probation" element={<ProbationPage />} />
            <Route path="/attendance" element={<AttendancePage />} />
            <Route path="/leave" element={<LeavePage />} />
            <Route path="/payroll" element={<PayrollPage />} />
            <Route path="/documents" element={<DocumentsPage />} />
            <Route path="/performance" element={<PerformancePage />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/succession" element={<SuccessionPage />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/team-health" element={<TeamHealthPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/simulator" element={<SimulatorPage />} />
            <Route path="/reports" element={<ReportsPage />} />
            <Route path="/activity" element={<ActivityLogPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
      </RecruitmentProvider>
    </HrStoreProvider>);

}