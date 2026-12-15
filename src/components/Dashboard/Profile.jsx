import Card from "../../main components/Carrd";
import Card2 from "../../main components/Card";
import Button from "../../main components/button";
import "../../forcss/profile.css";

const Profile = () => {
    return (
        <Card id="profilepage">

            <h2>Profile Settings</h2>

            <h3>Personal Information</h3>

            <Card id="personal">

                <Card2>
                    <label>Full Name</label>
                    <input type="text" placeholder="Enter your full name" />
                </Card2>

                <Card2>
                    <label>Date of Birth</label>
                    <input type="text" placeholder="dd-mm-yyyy" />
                </Card2>

                <Card2>
                    <label>Email Address</label>
                    <input type="email" placeholder="demo@gmail.com" />
                </Card2>

                <Card2>
                    <label>Phone Number</label>
                    <input type="tel" value="" placeholder="Enter your phone number" />
                </Card2>

            </Card>


            <h3 id="addressheading">Address Information</h3>

            <Card id="address">

                <Card2 id="street">
                    <label>Street Address</label>
                    <textarea placeholder="Enter your complete address"></textarea>
                </Card2>

                <Card2>
                    <label>PIN Code</label>
                    <input type="text" placeholder="Enter PIN code" />
                </Card2>

                <Card2>
                    <label>City</label>
                    <input type="text" placeholder="Enter city" />
                </Card2>

                <Card2>
                    <label>Country</label>
                    <input type="text" placeholder="Enter country" />
                </Card2>

                <Card2>
                    <label>GitHub Profile</label>
                    <input type="text" placeholder="Enter GitHub profile URL" />
                </Card2>

            </Card>


            <Card id="profilebuttons">

                <Button id="cancel" text="Cancel changes" />

                <Button id="save" text="Save changes" />

            </Card>

        </Card>
    );
};

export default Profile;