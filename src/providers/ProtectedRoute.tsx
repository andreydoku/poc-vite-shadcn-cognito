import { Navigate } from 'react-router';
import { useAuth } from './AuthProvider';


/*
possible improvements:
- redirect to the originally requested page after login
- handle different user roles/permissions
- show a custom "access denied" page instead of redirecting to home

*/

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
	const { isLoggedIn } = useAuth();

	if (!isLoggedIn()) {
		return <Navigate to="/" replace />;
	}

	return children;
};