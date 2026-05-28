import { useNavigate } from "react-router-dom";
import { useReducer } from "react"
import axios from "axios";

const initialState = {
    name: "",
    email: "",
    message: ""
}

const reducer = (state, action) => {
    switch (action.type) {
        case "SET_DETAILS":
            return {
                ...state,
                [action.name]: action.value
            }
        
        case "RESET":
            return initialState;
    
        default:
            return state;
    }
}

const SubmissionForm = () => {
    const [ state, dispatch ] = useReducer(reducer, initialState);

    function handleChange(e){
        dispatch({
            type: "SET_DETAILS",
            name: e.target.name,
            value: e.target.value
        })
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            let res = await axios.post("http://localhost:8080/query-form", state)
            dispatch({type: "RESET"})
            alert("Form Submitted Successfully");
        } catch (error) {
            console.log("form submission error:", error.message)
            let msg = error.response?.data?.message
            console.log("Error in form submission", msg)
        }
    }

    return (
        <div className="w-full max-w-md mx-auto my-10 p-6 bg-white border border-gray-200 rounded-2xl shadow-sm sm:p-8">
            <h1 className="text-2xl font-bold text-center text-blue-600 mb-8 sm:text-3xl">
                She Can Foundation
            </h1>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
                {/* Name Input */}
                <div className="relative">
                    <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-medium text-gray-600">
                        Name *
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={state.name}
                        placeholder="Enter your name"
                        required
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                {/* Email Input */}
                <div className="relative">
                    <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-medium text-gray-600">
                        Email *
                    </label>
                    <input
                        type="email"
                        name="email"
                        value={state.email}
                        placeholder="Enter your email"
                        required
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                {/* Message Input */}
                <div className="relative">
                    <label className="absolute -top-2.5 left-3 bg-white px-1 text-xs font-medium text-gray-600">
                        Message
                    </label>
                    <textarea
                        type= "text"
                        name="message"
                        value={state.message}
                        rows="4"
                        placeholder="Enter some message"
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                    />
                </div>

                {/* Submit Button */}
                <button 
                    type="submit"
                    className="w-full px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-full cursor-pointer transition duration-200 shadow-md text-center text-sm sm:text-base"
                >
                    Submit
                </button>
            </form>
        </div>
    );
};

export default SubmissionForm;
