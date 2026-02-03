import { H1, H2, P } from "@/components/ui/typography";
import { useAuth } from "@/providers/AuthProvider";
import { useEffect, useState } from "react";

export default function Page1() {
	
	const [todos, setTodos] = useState<Todo[]>( [] );
	
	const { isLoggedIn , authSession } = useAuth();
	
	const fetchTodos = async () => {
		const authToken = authSession.tokens?.idToken?.toString();
		if( !isLoggedIn() || !authToken ){
			return;
		}
		const todos = await getTodos(authToken);
		setTodos(todos);
	}
	
	useEffect(() => {
		
		fetchTodos();
		
	}, [])
	
	return (
		<div className="px-10 py-5 overflow-y-auto h-page-header">
			<H1>Page 1</H1>
			
			<div className="w-lg mx-auto mt-7">
				<H2>Todo List</H2>
				
				<ul className="my-6 ml-6 list-disc [&>li]:mt-2">
					{todos.map((todo: Todo) =>
						<li key={todo.id}>
							{todo.title}
						</li>
					)}
				</ul>
			</div>
			
			
			
			
		</div>
	);
}

export interface Todo {
	userId: string;
	id: string|null;
	title: string;
	isDone: boolean;
}

export async function getTodos(authToken:string): Promise<Todo[]>{
	
	
	
	
	const baseUrl:string|undefined = import.meta.env.VITE_TODOS_API
	const resource = "todos";
	const url = `${baseUrl}/${resource}`;
	
	if( !baseUrl ){
		console.error("VITE_TODOS_API not set");
		return Promise.reject("VITE_TODOS_API not set");
	}
	
	
	try{
		
		const response = await fetch( url , {
			
			method: "GET",
			headers: {
				"Accept": "application/json",
				"Authorization": authToken,
			},
			mode: "cors", // no-cors, *cors, same-origin
			
		});
		
		const todos:Todo[] = await response.json();
		console.log({ todos });
		
		return todos;
		
	}
	catch(error){
		console.error("error retrieving Todos");
		return Promise.reject(error);
	}
	
}