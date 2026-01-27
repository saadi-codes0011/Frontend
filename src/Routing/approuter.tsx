import { BrowserRouter, Route, Routes } from "react-router";
import Landingpage from "../MainPage/landingpage";
import { HomeView } from "../MainPage/home";
import { AboutUs } from "../MainPage/about";
import { FeaturesDetail } from "../MainPage/features";
import { Pricing } from "../MainPage/pricing";
import SignupPage from "../AccountInfo/signup";
import LoginPage from "../AccountInfo/login";
import Dashboard from "../Pages/dashbaord";
import Sidebar from "../components/sidebar";

export default function Approuter() {
    return <>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Landingpage />} />
                <Route path="/Home" element={<HomeView />} />
                <Route path="/About" element={<AboutUs />} />
                <Route path="/Features" element={<FeaturesDetail />} />
                <Route path="/Pricing" element={<Pricing />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/sidebar" element={<Sidebar/>} />
            </Routes>
        </BrowserRouter>
    </>
}