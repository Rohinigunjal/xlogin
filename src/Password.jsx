import React, { useState } from 'react'

const Password = () => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [userName, setUserName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e)=>{
    e.preventDefault();
    if(userName=== "user" && password==="password"){
      setError("");
      setIsSubmitted(true);
    }else{
      setError("Invalid username or password");
      setIsSubmitted(false);      
    }
  }

  return (
    <div style={{ margin: "50px 50px" }}>
            <h1>Login Page</h1>
            {isSubmitted ? (
                <p>Welcome, {userName}!</p>
            ) : (
                <form onSubmit={handleSubmit}>
                    {error && <p>{error}</p>}

                    <div>
                        <label htmlFor="username">Username:</label>
                        <input
                            type="text"
                            id="username"
                            placeholder="Enter Username"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ marginTop: "10px" }}>
                        <label htmlFor="password">Password:</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div style={{ marginTop: "15px" }}>
                        <button type="submit">Submit</button>
                    </div>
                </form>
            )}
        </div>
  )
}

export default Password