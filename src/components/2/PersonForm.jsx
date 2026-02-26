import { useState } from "react";

const FIX_PERSON_DATA = { firstName: 'Barbara', lastName: 'Hepworth', email: 'bhepworth@react.com' };

export default function PersonForm(){
    const [person, setPerson] = useState(FIX_PERSON_DATA);

    function handleChange(e){
        setPerson({
            ...person,
            [e.target.name]: e.target.value
        })
    }

    return (<div>
        <span>First Name: </span>
        <input type="text" name="firstName" onChange={handleChange} value={person.firstName}/><br />
        <span>Last Name: </span>
        <input type="text" name="lastName" onChange={handleChange} value={person.lastName}/><br />
        <span>Email: </span>
        <input type="text" name="email" onChange={handleChange} value={person.email}/>

        
        <h3>Current State: </h3>
        <p>{JSON.stringify(person)}</p>
    </div>)
}