
import { H1, P } from "@/components/ui/typography";
import { useAuth } from "@/providers/AuthProvider";


export default function Home() {
	
	const { isLoggedIn , authSession } = useAuth();
	console.log({authSession});
	
	const firstName = authSession.tokens?.idToken?.payload?.given_name as string;
	const lastName = authSession.tokens?.idToken?.payload?.family_name as string;
	
	return (
		<div className="px-10 py-5 overflow-y-auto h-page-header">
			<H1>Home Page</H1>
			
			<P>Is Logged In: {isLoggedIn().toString()}</P>
			<P>User: {firstName} {lastName}</P>
			
		</div>
	);
}