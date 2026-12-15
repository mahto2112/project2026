import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/landingPage.jsx";
import SignupPage from "./pages/signup.jsx";
import LoginPage from "./pages/loginPage.jsx";

import DashboardPage from "./pages/dashboardPage.jsx";

import Navbar from "./components/Dashboard/Topnavbar.jsx";
import Sidebar from "./components/Dashboard/Sidebar.jsx";

import Overview from "./components/Dashboard/Overview.jsx";
import Profile from "./components/Dashboard/Profile.jsx";
import Security from "./components/Dashboard/Security.jsx";
import Notification from "./components/Dashboard/Notification.jsx";
import Help from "./components/Dashboard/Help and support.jsx";


function App() {
    return (
        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Landing />} />

                <Route path="/signup" element={<SignupPage />} />

                <Route path="/login" element={<LoginPage />} />


                <Route path="/overview" element={<DashboardPage />} />


                <Route
                    path="/profile"
                    element={
                        <>
                            <Navbar />
                            <Sidebar />
                            <Profile />
                        </>
                    }
                />


                <Route
                    path="/security"
                    element={
                        <>
                            <Navbar />
                            <Sidebar />
                            <Security />
                        </>
                    }
                />


                <Route
                    path="/notification"
                    element={
                        <>
                            <Navbar />
                            <Sidebar />
                            <Notification />
                        </>
                    }
                />


                <Route
                    path="/help"
                    element={
                        <>
                            <Navbar />
                            <Sidebar />
                            <Help />
                        </>
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;