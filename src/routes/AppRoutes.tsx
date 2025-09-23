import { Route, Routes } from "react-router-dom";
import EduLoanDashboard from "@/features/edu-loan/pages/dashboard";
import HomePage from "@/features/home/pages/home";
import MutualFundLanding from "@/features/mutual-fund/pages/dashbaord";
import SignUp from "@/features/auth/pages/signup";
import Login from "@/features/auth/pages/login";
import LayoutWrapper from "@/components/layouts/layout-wrapper";
import ProfilePage from "@/features/profile/pages/profile";

export default function AppRoutes() {
	return (
		<Routes>

			<Route path="/signup" element={<SignUp />} />
			<Route path="/login" element={<Login />} />


			<Route path="/" element={<LayoutWrapper />}>
			    <Route path="/profile" element={<ProfilePage />} />
				<Route index element={<HomePage />} />
				<Route path="/mutual-fund" element={<MutualFundLanding />} />

				<Route path="/edu-loan" element={<EduLoanDashboard />} />
			<Route path="*" element={<div>Not Found</div>} />

			</Route>

			
		</Routes>
	);
}

