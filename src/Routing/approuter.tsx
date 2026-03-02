import { BrowserRouter, Route, Routes, Navigate } from "react-router";
import Landingpage from "../MainPage/landingpage";
import SignupPage from "../AccountInfo/signup";
import LoginPage from "../AccountInfo/login";
import Dashboard from "../Pages/Admin/dashbaord";
import MainLayout from "../Pages/MainLayout";
import Employees from "../Pages/Admin/Students";
import FeeManagement from "../Pages/Admin/feesmanagement";
import AcademicManagement from "../Pages/Admin/AcadimicManagement";
import DailyAttendance from "../Pages/Admin/Attendance";
import ProfileSettingsPage from "../Pages/Admin/Setting";

export default function Approuter() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Landingpage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/login" element={<LoginPage />} />

                {/* Dashboard Routes with Persistent Sidebar */}
                <Route element={<MainLayout />}>
                    {/* Default path inside /app should be dashboard */}
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/employees" element={<Employees/>} />
                    <Route path="/attendance" element={<DailyAttendance/>} />
                    <Route path="/payroll" element={<FeeManagement/>} />
                    <Route path="/reports" element={<div className="p-10 text-2xl font-bold">Reports Page coming soon...</div>} />
                    <Route path="/Academic" element={<AcademicManagement/> } />
                    <Route path="/settings" element={<ProfileSettingsPage/>} />
                </Route>

                {/* Catch-all route to redirect back home or 404 */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </BrowserRouter>
    );
}