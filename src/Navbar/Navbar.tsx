import { cn } from '@/lib/utils';
import { NavLink } from 'react-router';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuth } from '@/providers/AuthProvider';

export default function Navbar() {
	
	const links = [
		{ name: "Home", path: "/" },
		{ name: "Page 1", path: "/page1" },
	]
	
	const { isLoggedIn , authSession } = useAuth();
	
	
	
	const linkClassName = "h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer no-underline";
	
	return (
		<nav className="sticky h-header top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-6 [&_*]:no-underline" >
			
			<div className='h-full flex space-between items-center'>
				
				<ul className='w-full flex items-center gap-4'>
					
					{links.map(link => 
						<li key={link.path}>
							<NavLink to={link.path} className={({ isActive }) => cn(linkClassName, isActive ? "bg-accent text-accent-foreground" : "text-foreground/80 hover:text-foreground")}>
								{link.name}
							</NavLink>
						</li>
					)}
					
				</ul>
				
				{ !isLoggedIn() && 
					<NavLink to="/login" className={({ isActive }) => cn(linkClassName, isActive ? "bg-accent text-accent-foreground" : "text-foreground/80 hover:text-foreground")}>
						Login
					</NavLink>
				}
				
				
				{ isLoggedIn() && 
					<div className="ml-4 flex items-center gap-2">
						<Avatar>
							<AvatarFallback>{getInitials()}</AvatarFallback>
						</Avatar>
						<NavLink to="/logout" className={({ isActive }) => cn(linkClassName, isActive ? "bg-accent text-accent-foreground" : "text-foreground/80 hover:text-foreground")}>
							Logout
						</NavLink>
					</div>
				}
				
				
				
				
			</div>
		</nav>
	);
	
	function getInitials() {
		const firstName = authSession.tokens?.idToken?.payload?.given_name as string;
		const lastName = authSession.tokens?.idToken?.payload?.family_name as string;
		
		if (!firstName || !lastName) return "??";
		
		return `${firstName.charAt(0)}${lastName.charAt(0)}`;
	}
}
