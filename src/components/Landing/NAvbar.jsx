import "../../forcss/navbar.css";
import Card from "../../main components/Carrd";
import Card2 from '../../main components/Card.jsx';
import Button from '../../main components/button.jsx';
// import { Link } from "react-router-dom";

const Navbar = () => {
    // const navigate = useNavigate();
    return (
         <>
            <Card id="nav">




                <Card2 id="head">
                    <h1>WebTech Practice</h1>
                </Card2>
                <Card2 id="right">

                    <Button className="nav1" text="About" />

                    <Button className="nav1" text="Services" />

                    <Button className="nav1" text="theme" />

                    <Button className="nav1" text="login" />

                    <Button className="nav1" id="up" text="Signup" />


                </Card2>


            </Card>

        </>
    );
};
export default Navbar;