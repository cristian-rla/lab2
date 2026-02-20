import {useEffect, useState} from 'react';

interface User {
    id:number;
    name:string;
}

export default function Primer(){
    const [users, setUsers] = useState<User[]>([]);
    const getUsers = async () => {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        setUsers(data);
    }
    
    useEffect(() => {
        getUsers();
    }, []);

    return (<div>
        <h1>Users</h1>
        <ul>
            {users.map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    </div>
    );

}