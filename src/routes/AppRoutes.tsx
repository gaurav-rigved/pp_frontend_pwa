import { Route, Routes, Navigate } from "react-router-dom";
import ExamplePage from "../features/example/pages/ExamplePage";
import SignUp from "@/features/auth/pages/signup";
import Login from "@/features/auth/pages/login";
export default function AppRoutes() {
	return (
		<Routes>
			<Route path="/" element={<Navigate to="/example" replace />} />
			<Route path="/example" element={<ExamplePage />} />
			<Route path="*" element={<div>Not Found</div>} />
			<Route path="/signup" element={<SignUp />} />
   			<Route path="/login" element={<Login />} />
		</Routes>
	);
}

