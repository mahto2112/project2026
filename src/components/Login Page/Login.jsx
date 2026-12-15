
import { useState } from 'react';

import Button from '../../main components/button';

import '../../forcss/Login.css';
import Card from '../../main components/Carrd.jsx';
import Inpt from '../../main components/Input.jsx';
import Label from '../../main components/Labell.jsx';

import Para from '../../main components/Para.jsx';
import Card2 from '../../main components/Card.jsx';




const Login = () => {
    // const [name, setName] = useState('');
    // const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     // Handle signup logic here
    // };

    return (
        <>

            <Card id="Login">
                <Card2 id="high"  >
                    <h1>Welcome Back</h1>
                    <Para className="sub" text="Sign in to access the practice dashboard." />
                </Card2>
                <Card2 id="ipp">


                    <Card2 id="email">
                        <Label />Email Address:
                        <Inpt id="gmail" type="email" className="middle" placeholder="Enter your email" />
                    </Card2>

                    <Card2 id="footer2"  >
                        <Label />Password:
                        <Inpt id="logpass" type="Password" className="middle" placeholder="Enter your password" />

                    </Card2>
                    <Para className="sub" text="Password must be at least 8 characters long"  >  </Para>
                    <Card2 id="checked">
                        <Inpt type="checkbox" />
                        <Para text="Remember me for 30 days" >
                            <a href="#">Forgot Password?</a>
                        </Para>
                    </Card2>
                    <Card2 id="fut" >
                        <Button id="btn" text="Sign In"></Button>
                        <Para className="sub" id="last" text="New Webtech practice?">
                            <a href="#" id="link">Sign up</a>
                        </Para>
                    </Card2>
                </Card2>
            </Card>



        </>
    );
};

export default Login;