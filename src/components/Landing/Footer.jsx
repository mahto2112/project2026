

import '../../forcss/footer.css';

import Card from "../../main components/Carrd";
import Card2 from '../../main components/Card.jsx';
// import { useNavigate } from 'react-router-dom';
import Button from '../../main components/button.jsx';

const Navbar = () => {
    // const navigate = useNavigate();
    return (
        <>
            <Card id="nav">




                <Card2 id="left">
                    <h1>@2025 WebTech Practice.Build for learning and growth</h1>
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