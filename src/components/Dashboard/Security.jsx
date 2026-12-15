import Card from "../../main components/Carrd";
import Card2 from "../../main components/Card";
import Button from "../../main components/button";
import "../../forcss/Security.css";

const Security = () => {
    return (
        <Card id="securitypage">

            <h2>Security Settings</h2>

            <h3>Security Settings</h3>

            <p id="securitytext">
                Keep your account secure by using a strong password and changing it regularly.
            </p>

            <Card id="passwordbox">

                <Card2>
                    <label>Current Password</label>
                    <input type="password" placeholder="Enter current password" />
                </Card2>

                <Card2>
                    <label>New Password</label>
                    <input type="password" placeholder="Minimum 6 characters" />
                </Card2>

                <Card2 id="confirm">
                    <label>Confirm New Password</label>
                    <input type="password" placeholder="Re-enter new password" />
                </Card2>

            </Card>

            <Card id="securitybuttons">
                <Button id="clear" text="Clear" />
                <Button id="update" text="Update Password" />
            </Card>

            <hr />

            <h3>Security Information</h3>

            <Card id="securityinfo">

                <Card2 className="info">
                    <span>▣</span>
                    <h3>Account Created</h3>
                    <p>8/31/2025</p>
                </Card2>

                <Card2 className="info">
                    <span>▣</span>
                    <h3>Last Updated</h3>
                    <p>Never updated</p>
                </Card2>

                <Card2 className="info">
                    <span>▣</span>
                    <h3>Session</h3>
                    <p>Current browser session active</p>
                </Card2>

            </Card>

        </Card>
    );
};

export default Security;