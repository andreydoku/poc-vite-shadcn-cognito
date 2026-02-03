import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card"
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { useAuth } from "@/providers/AuthProvider"


export default function LoginPage() {
	
	
	const [email, setEmail] = useState<string>('');
	const [password, setPassword] = useState<string>('');


	const { login } = useAuth();

	async function handleSubmit(event: React.FormEvent) {
		event.preventDefault()
		//console.log('Login attempted with:', { email, password });
		try {
			await login(email, password);
			//navigate("/");
		} catch (error: any) {
			alert("Login failed: " + error.message);
		}

	}
	
	return (
		<div className="bg-muted flex h-page-minus-header flex-col items-center justify-center gap-6 p-6 md:p-10">
			<div className="flex w-full max-w-sm flex-col gap-6">
				<div className="flex flex-col gap-6">
					<Card>
						<CardHeader className="text-center">
							<CardTitle className="text-xl">Welcome back</CardTitle>
						</CardHeader>
						<CardContent>
							<form onSubmit={handleSubmit}>
								<FieldGroup>
									<Field>
										<FieldLabel htmlFor="email">Email</FieldLabel>
										<Input
											id="email"
											type="email"
											placeholder="m@example.com"
											required
											onChange={(e) => setEmail(e.target.value)}
										/>
									</Field>
									<Field>
										<div className="flex items-center">
											<FieldLabel htmlFor="password">Password</FieldLabel>
											<a
												href="#"
												className="ml-auto text-sm underline-offset-4 hover:underline"
											>
												Forgot your password?
											</a>
										</div>
										<Input 
											id="password" 
											type="password" 
											required 
											onChange={(e) => setPassword(e.target.value)}
										/>
									</Field>
									<Field>
										<Button type="submit">Login</Button>
										<FieldDescription className="text-center">
											Don&apos;t have an account? <a href="#">Sign up</a>
										</FieldDescription>
									</Field>
								</FieldGroup>
							</form>
						</CardContent>
					</Card>
					<FieldDescription className="px-6 text-center">
						By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
						and <a href="#">Privacy Policy</a>.
					</FieldDescription>
				</div>
			</div>
		</div>
	)
}

