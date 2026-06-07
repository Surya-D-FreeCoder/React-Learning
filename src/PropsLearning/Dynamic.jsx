function Dynamic() {


    const profile = data.map((person) => {
        console.log(person);
        return (
            <div key={person.id} className="profile-card">
                <p>Roll No: {person.id}</p>
                <h3>{person.name}</h3>
                <p>Age: {person.age}</p>  
                <p>Status: {person.isonline ? 'Online' : 'Offline'}</p>
            </div>
        )
    })

    return(
        <>
            <h1>Dynamic Props</h1>
            {profile}
        </>
    )
}

    const data = [
        {id: 101, name: 'John', age: 30, isonline: true},
        {id: 201, name: 'Jane', age: 25, isonline: false},
        {id: 301, name: 'Bob', age: 35, isonline: true}
    ]

export default Dynamic;