import React from 'react'

const Register = () => {
    const [formData, setFormData] = useState({
        name:"",
        email:"",
        password:""
    });

    const handleChange=()=>{}
    const handleSubmit=()=>{}

    return (
        <div>
            <h1>Register from</h1>
            <form action="">
                <label htmlFor="name">Name:</label>
                <input type="text" name="name" onChange={handleChange}
                value={formData.name}
                />

                <label htmlFor="email">Email:</label>
                <input type="email" name="email" onChange={handleChange}
                value={formData.email}
                />

                <label htmlFor="password">Password:</label>
                <input type="password" name="password" onChange={handleChange}
                value={formData.password}
                />
            </form>
        </div>
    )
}

export default Register