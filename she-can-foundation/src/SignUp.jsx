import axios from "axios";
import { useReducer } from "react";
import { Link, useNavigate } from "react-router-dom";

const initialState = {
    name:"",
    email:"",
    mob:"",
    dob:"",
    password:""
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
            return state
    }
}

const SignUp = () => {
    const [ state, dispatch ] = useReducer(reducer, initialState);
    const navigate = useNavigate();

    function handleChange(e){
        const {name, value} = e.target;

        dispatch({
            type: "SET_DETAILS",
            name: e.target.name,
            value: e.target.value
        })
    }

    async function handleSubmit(e){
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:8080/signup", state)
            dispatch({type: "RESET"})
            navigate("/signin")
        } catch (error) {
            console.log("Error in SignUp", error.message)
            const msg = error.response?.data?.message
            console.log("message", msg)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md p-6 shadow-2xl rounded-md bg-white">
                <h1 className="text-blue-500 text-3xl text-center font-bold mb-6">Sign Up</h1>
                <form className="space-y-6" onSubmit={handleSubmit}>
                    {/* Name Input */}
                    <div className="relative">
                        <label 
                        className="absolute bg-white left-4 -top-3 px-1 block text-blue-700 text-sm"
                        htmlFor="name">
                        Name *
                        </label>
                        <input
                        type="text"
                        name="name"
                        value={state.name}
                        placeholder="Enter you full name"
                        required
                        className="w-full border px-4 py-2 focus:ring rounded-lg focus:outline-none focus:border-blue-300"
                        onChange={handleChange}
                        />
                    </div>
                    {/* Email Input */}
                    <div className="relative">
                        <label 
                        className="absolute bg-white left-4 -top-3 px-1 block text-blue-700 text-sm"
                        htmlFor="email">
                        Email *
                        </label>
                        <input
                        type="text"
                        name="email"
                        value={state.email}
                        placeholder="Enter your email"
                        required
                        className="w-full border px-4 py-2 focus:ring rounded-lg focus:outline-none focus:border-blue-300"
                        onChange={handleChange}
                        />
                    </div>
                    {/* Mobile Input */}
                    <div className="relative">
                        <label 
                        className="absolute bg-white left-4 -top-3 px-1 block text-blue-700 text-sm"
                        htmlFor="mob">
                        Mobile
                        </label>
                        <input
                        type="number"
                        name="mob"
                        value={state.mob}
                        placeholder="Enter you number"
                        required
                        className="w-full border px-4 py-2 focus:ring rounded-lg focus:outline-none focus:border-blue-300"
                        onChange={handleChange}
                        />
                    </div>
                    {/* DOB Input */}
                    <div className="relative">
                        <label 
                        className="absolute bg-white left-4 -top-3 px-1 block text-blue-700 text-sm"
                        htmlFor="date">
                        Date of Birth
                        </label>
                        <input
                        type="date"
                        name="dob"
                        value={state.dob}
                        placeholder="Enter you full name"
                        required
                        className="w-full border px-4 py-2 focus:ring rounded-lg focus:outline-none focus:border-blue-300"
                        onChange={handleChange}
                        />
                    </div>
                    {/* Password Input */}
                    <div className="relative mb-6">
                        <label className="absolute bg-white left-4 -top-3 px-1 block text-blue-700 text-sm" htmlFor="password">Password</label>
                        <input
                        type="password"
                        name="password"
                        value={state.password}
                        id="password"
                        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-300" placeholder="Enter your password"
                        onChange={handleChange}
                        />
                    </div>
                    {/* SignUp Button */}
                    <button
                    type="submit"
                    className="w-full bg-green-500 hover:bg-green-600 py-2 rounded-full text-white font-semibold text-lg"
                    >
                        Register
                    </button>
                </form>
                <p className="text-gray-600 text-sm mt-4">
                    Already have an account? <Link to={"/signin"} className="hover:underline text-blue-500">Sign In</Link>
                </p>
            </div>
        </div>
    )
}

export default SignUp;