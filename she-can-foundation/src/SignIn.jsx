import { Link, useNavigate } from "react-router-dom";
import { useReducer } from "react";
import axios from "axios";

const initialState = {
    email: "",
    password: ""
}

const reducer = (state, action) => {
    switch (action.type) {
        case "SET_DETAILS":
            return{
                ...state,
                [action.name]: action.value
            }
        
        case "RESET":
            return initialState
    
        default:
            return state;
    }
}

const SignIn = () => {
    const [ state, dispatch ] = useReducer(reducer, initialState);
    const navigate = useNavigate();

    function handleChange(e){
        dispatch ({
            type: "SET_DETAILS",
            name: e.target.name,
            value: e.target.value
        })
    }

    async function handleSubmit(e){
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:8080/signin", state)

            dispatch({type: "RESET"})
            navigate("/form")
            alert("SignIn successfully")
        } catch (error) {
            const msg = error.response?.data?.message || "Login Failed"
            console.log("Error in SignIn form:", msg)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
                <h2 className="text-3xl font-bold mb-6 text-center text-blue-500">Sign In</h2>
                <form onSubmit={handleSubmit}>
                    {/* Email Input */}
                    <div className="relative mb-4">
                        <label className="absolute bg-white left-4 -top-3 px-1 block text-blue-700 text-sm" htmlFor="email">Email</label>
                        <input 
                        onChange={handleChange} 
                        type="email"
                        name="email"
                        value={state.email}
                        id="email" 
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300" placeholder="Enter your email"
                        />
                    </div>
                    {/* Password Input */}
                    <div className="relative mb-6">
                        <label className="absolute bg-white left-4 -top-3 px-1 block text-blue-700 text-sm" htmlFor="password">Password</label>
                        <input 
                        onChange={handleChange}
                        type="password"
                        name="password"
                        value={state.password}
                        id="password" className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300" placeholder="Enter your password" />
                    </div>
                    {/* SignIn Button */}
                    <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded-full hover:bg-blue-600 transition duration-200">
                        Sign In
                    </button>
                </form>
                <p className="text-gray-600 text-sm mt-4">
                    Don't have an account? <Link to="/signup" className="text-blue-500 hover:underline">Sign up</Link>
                </p>
            </div>
        </div>
    )
}

export default SignIn;