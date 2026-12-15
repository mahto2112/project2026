import Card from "../../main components/Carrd";
import Card2 from "../../main components/Card";
import Button from "../../main components/button";
import "../../forcss/help.css";

const Help = () => {
    return (
        <Card id="helppage">

            <h2>Help & Support</h2>

            <h3 id="faq">❓ &nbsp; Frequently Asked Questions</h3>

            <Card id="questions">

                <Card2>
                    <h3>How do I update my profile?</h3>
                    <p>
                        Click on "Profile Settings" in the sidebar to edit your
                        personal information, address, and other details.
                    </p>
                </Card2>

                <Card2>
                    <h3>Is my data secure?</h3>
                    <p>
                        This is a demo application that stores data in your
                        browser's localStorage. In a production app, data would
                        be encrypted and stored securely on servers.
                    </p>
                </Card2>

                <Card2>
                    <h3>How do I change my password?</h3>
                    <p>
                        Go to "Security" in the sidebar, enter your current
                        password, then set and confirm your new password.
                    </p>
                </Card2>

            </Card>

            <h3 id="contact">📞 &nbsp; Contact Support</h3>

            <p id="supporttext">
                This is a demonstration application for learning web development.
                In a real application, you would find contact information and
                support options here.
            </p>

        </Card>
    );
};

export default Help;