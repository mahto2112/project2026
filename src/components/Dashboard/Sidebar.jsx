import Card from "../../main components/Carrd";
import Card2 from "../../main components/Card";
import Button from "../../main components/button";
import "../../forcss/side.css";

import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {

    const navigate = useNavigate();
    const location = useLocation();

    return (
        <Card id="side">

            <Card id="topcorner">

                <Card2>
                    <Button id="avtar" text="DU" />
                </Card2>

                <Card2 id="name">
                    <h2>Demo user</h2>
                    <h3>demo@example.com</h3>
                </Card2>

            </Card>

            <hr />

            <h3>DASHBOARD</h3>

            <Card id="over">

                <Card2
                    className={location.pathname === "/overview" ? "active" : ""}
                    onClick={() => navigate("/overview")}
                >
                    Overview
                </Card2>

                <Card2
                    className={location.pathname === "/profile" ? "active" : ""}
                    onClick={() => navigate("/profile")}
                >
                    Profile Setting
                </Card2>

                <Card2
                    className={location.pathname === "/security" ? "active" : ""}
                    onClick={() => navigate("/security")}
                >
                    Security
                </Card2>

                <Card2
                    className={location.pathname === "/notification" ? "active" : ""}
                    onClick={() => navigate("/notification")}
                >
                    Notification
                </Card2>

            </Card>

            <h3>QUICK ACTION</h3>

            <Card>
                <Card2
                    className={location.pathname === "/help" ? "active" : ""}
                    onClick={() => navigate("/help")}
                >
                    Help & Support
                </Card2>
            </Card>

            <h3>Account</h3>

            <Card>
                <Card2 onClick={() => navigate("/login")}>
                    Logout
                </Card2>
            </Card>

        </Card>
    );
};

export default Sidebar;