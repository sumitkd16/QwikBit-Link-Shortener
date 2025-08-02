import { Route, Routes } from "react-router-dom";
import Navbar from "./components/NavBar";
import ShortenUrlPage from "./components/ShortenUrlPage";
import { Toaster } from "react-hot-toast";
import Landingpg from "./Components/Landingpg.jsx";
import Registerpg from "./Components/Registerpg.jsx";
import Loginpg from "./Components/Loginpg.jsx";
import DashboardLayout from "./components/Dashboard/DashboardLayout";
import PrivateRoute from "./PrivateRoute";
import Errorpg from "./components/Errorpg.jsx";

// <PrivateRoute publicPage={true}>
//      <RegisterPage />
// </PrivateRoute>

const AppRouter = () => {
    const hideHeaderFooter = location.pathname.startsWith("/s");

    return (
        <>
            {!hideHeaderFooter && <Navbar /> }
            <Toaster position='top-center'/>
            <Routes>
                <Route path="/" element={<Landingpg />} />
                <Route path="/s/:url" element={<ShortenUrlPage />} />
                <Route path="/register" element={<PrivateRoute publicPage={true}><Registerpg /></PrivateRoute>} />
                <Route path="/login" element={<PrivateRoute publicPage={true}><Loginpg /></PrivateRoute>} />

                <Route path="/dashboard" element={ <PrivateRoute publicPage={false}><DashboardLayout /></PrivateRoute>} />
                <Route path="/error" element={ <Errorpg />} />
                <Route path="*" element={ <Errorpg message="We can't seem to find the page you're looking for"/>} />
            </Routes>
        </>
    );
}


export default AppRouter;

export const SubDomainRouter = () => {
    return (
        <Routes>
            <Route path="/:url" element={<ShortenUrlPage />} />
        </Routes>
    )
}