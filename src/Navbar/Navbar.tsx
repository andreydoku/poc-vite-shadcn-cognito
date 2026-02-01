


const links = [
	{ name: "Home", path: "/" },
	{ name: "Page 1", path: "/page1" },
]


import { cn } from '@/lib/utils';
// src/components/Navbar.jsx
import { NavLink } from 'react-router';

function Navbar() {
	
	
	const linkClassName = "h-9 w-max items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer no-underline";
	
	return (
		<nav className="sticky h-header top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-6 [&_*]:no-underline" >
			<ul className='h-full flex items-center gap-4'>
				
				{links.map(link => 
					<li key={link.path}>
						<NavLink to={link.path} className={({ isActive }) => cn(linkClassName, isActive ? "bg-accent text-accent-foreground" : "text-foreground/80 hover:text-foreground")}>
							{link.name}
						</NavLink>
					</li>
				)}
				
			</ul>
		</nav>
	);
}

export default Navbar;
