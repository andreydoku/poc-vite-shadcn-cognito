import { signIn, signOut, type AuthSession, type SignInOutput, fetchUserAttributes, fetchAuthSession } from "aws-amplify/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";




import { Amplify } from "aws-amplify";


if (!import.meta.env.VITE_USER_POOL_ID) {
  throw new Error("VITE_USER_POOL_ID is not defined in environment variables");
}
if (!import.meta.env.VITE_USER_POOL_CLIENT_ID) {
  throw new Error(
    "VITE_USER_POOL_CLIENT_ID is not defined in environment variables",
  );
}

const config = {
  Auth: {
    Cognito: {
      userPoolId: import.meta.env.VITE_USER_POOL_ID,
      userPoolClientId: import.meta.env.VITE_USER_POOL_CLIENT_ID,
    },
  },
};
Amplify.configure(config);




const defaultAuthSession: AuthSession = {
	tokens: undefined,
	credentials: undefined,
	identityId: undefined,
	userSub: undefined,
};

type AuthState = {
	login(username: string, password: string): Promise<void>;
	logout(): Promise<void>;
	isLoggedIn(): boolean;
	authSession: AuthSession;
}
const defaultValue:AuthState = {
	login: async (username: string, password: string) => { console.log("default login") },
	logout: async () => { console.log("default logout") },
	isLoggedIn: () => { return false; },
	authSession: defaultAuthSession,
}

const AuthContext = createContext<AuthState>(defaultValue);





export default function AuthProvider({ children }: { children: React.ReactNode }) {
	
	
	const [authSession, setAuthSession] = useState<AuthSession>(defaultAuthSession);
	
	
	useEffect(() => {
		async function fetchSession() {
			try {
				const session = await fetchAuthSession();
				console.log("Fetched auth session on mount:", session);
				setAuthSession(session);
			} catch (error) {
				console.error("Error fetching auth session on mount:", error);
			}
		}
		fetchSession();
	}, [])
	
	
	
	
	const navigate = useNavigate();
	
	function isLoggedIn(): boolean {
		return authSession.tokens !== undefined;
	}
	
	async function login(username: string, password: string) {

		try {
			const signInOutput: SignInOutput = await signIn({
				username: username,
				password: password,
			});
			console.log("Login successful:");
			console.log({ signInOutput });

			const session = await fetchAuthSession();
			console.log("Auth session fetched:", session);
			setAuthSession(session);

			navigate("/");
		}
		catch (error) {
			console.error("AuthProvider initialization error:", error);
		}
		
	}
	async function logout(){
		await signOut({ global: true });
		setAuthSession(defaultAuthSession);
		
  		navigate("/");
	}
	
	
	const value:AuthState = {
		login,
		logout,
		isLoggedIn,
		authSession,
	}
	
	return (
		<AuthContext.Provider value={value}>
			{children}
		</AuthContext.Provider>
	);
}
export const useAuth = () => useContext(AuthContext);
