
import '../../forcss/overview.css';
import Card from '../../main components/Carrd';                       
import Para from '../../main components/Para';
import Button from '../../main components/button';
import Card2 from '../../main components/Card';

const Overview =() =>{

    return(
<Card id="view">
    <h2>Welcome back,Demo user</h2>
    <Para id="sub" >Manage your profile settings and account preferences your data is securely stored in your browser's local storage.</Para>
    <Card2 id="midd">
        <Card2 className="four">
            <Para className="boxx">Theme</Para>
            <Para className="box">Dark/light mode persisted
                <br />across all pages
            </Para>
            <Button className="btn"></Button>
        </Card2>
        <Card2 className="four">
             <Para className="boxx">Authentication</Para>
            <Para className="box">Secure session stored in
                <br /> browser storage</Para>
             <Button className="btn"></Button>
        </Card2>
        <Card2 className="four">
             <Para className="boxx">Profile</Para>
            <Para className="box">20% profile completed(1/5
               <br /> field)
            </Para>
             <Button className="btn"></Button>
        </Card2>
        <Card2 className="four">
             <Para className="boxx">Security</Para>
            <Para className="box">Password protection and
                <br />account security
            </Para>
             <Button className="btn"></Button>
        </Card2>
    </Card2>
    <Card2 >
        <h2>Quick Action</h2>
        <Card2 id="footer">
            <Card2 className="foot">
                <Para>Edit Profile</Para>
                <Para className="box2">Update your personal information</Para>
            </Card2>
             <Card2 className="foot">
                <Para>Change Password</Para>
                <Para className="box2">update your Account Security</Para>
                
            </Card2>
        </Card2>

    </Card2>
</Card>
    );
};
export default Overview;