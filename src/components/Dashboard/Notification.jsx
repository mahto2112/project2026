import Card from "../../main components/Carrd";
import Card2 from "../../main components/Card";
import Button from "../../main components/button";
import "../../forcss/notification.css";

const Notification = () => {
    return (
        <Card id="notificationpage">

            <h2>Notifications</h2>

            <h3>🔔 &nbsp; Notification Preferences</h3>

            <p id="notificationtext">
                Manage how and when you receive notifications about your account activity.
            </p>

            <Card id="preferences">

                <Card2 className="notificationbox">
                    <span>▧</span>

                    <h3>Email Notifications</h3>

                    <p>Receive important updates via email</p>

                    <label>
                        <input type="checkbox" defaultChecked />
                        Enable email notifications
                    </label>
                </Card2>

                <Card2 className="notificationbox">
                    <span>▣</span>

                    <h3>Security Alerts</h3>

                    <p>Get notified about security changes</p>

                    <label>
                        <input type="checkbox" defaultChecked />
                        Enable security alerts
                    </label>
                </Card2>

            </Card>


            <h3 id="recent">
                ▤ &nbsp; Recent Activity
            </h3>

            <Card id="activity">

                <Card2>
                    <span>☑</span>

                    <h3>Profile Updated</h3>

                    <p>Your profile information was successfully updated</p>

                    <p>Today</p>
                </Card2>

            </Card>

        </Card>
    );
};

export default Notification;