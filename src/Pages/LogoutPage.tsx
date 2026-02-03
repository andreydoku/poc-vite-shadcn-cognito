import { useAuth } from "@/providers/AuthProvider";
import { Navigate } from "react-router";




export default function LogoutPage() {
	
	const { logout } = useAuth();
	
	logout();
	
	
	return (
		// <div className={"p-2 overflow-y-auto h-page-header"}>
		// 	<h1>Logging out...</h1>
		// </div>
		<Navigate to="/" replace />
	);
}