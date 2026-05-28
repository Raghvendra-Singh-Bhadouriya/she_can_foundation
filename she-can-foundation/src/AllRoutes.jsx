import { Routes, Route } from "react-router-dom";
import SubmissionForm from "./SubmissionForm";
import LandingPage from "./LandingPage";
import SignUp from "./SignUp";
import SignIn from "./SignIn";


const AllRoutes = () => {
    return(
        <>
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/form" element={<SubmissionForm />} />
        </Routes>
        </>
    )
}

export default AllRoutes;