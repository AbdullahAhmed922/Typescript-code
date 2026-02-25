interface Todo {
    userId: number; 
    id: number;
    title: string;
    completed: boolean;
}
const fetchdata = async ()=>{
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
        if (!response.ok) {
            throw new Error(`Http error ${response.status}`);
        }
    }
    catch (error: any) {
        
    }
}