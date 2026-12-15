import { useNavigate } from "react-router-dom";

const Navbar = () => {

    const navigate = useNavigate();

    return (
        <>
            <button onClick={() => navigate("/about")}>
                About
            </button>

            <button onClick={() => navigate("/services")}>
                Services
            </button>

            <button onClick={() => navigate("/login")}>
                Login
            </button>

            <button onClick={() => navigate("/signup")}>
                Signup
            </button>
        </>
    );
};

export default Navbar;