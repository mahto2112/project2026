
import { useState } from 'react';

import Button from '../../main components/button';

import '../../forcss/signup.css';
import Card from '../../main components/Carrd.jsx';
import Inpt from '../../main components/Input.jsx';
import Label from '../../main components/Labell.jsx';
import Break from '../../main components/Break.jsx';
import Para from '../../main components/Para.jsx';

import Card2 from '../../main components/Card.jsx';




const Signup = () => {

        // const [name, setName] = useState('');
    // const [email, setEmail] = useState('');
    // const [password, setPassword] = useState('');

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     // Handle signup logic here
    // };

    return (
        <>

            <Card id="signup">
                <h1>Create your account</h1>
                <Para className="sub" text="Sign up to access the practice dashboard." />

                <Card2 id="ipp">
                    <Card2 id="top"  >
                        <Card2>
                            <Label />First Name:
                            <Inpt id="name" type="text" className="box1" placeholder="Enter your first name" />
                        </Card2>
                        <Card2 >
                            <Label />Last Name:
                            <Inpt type="text" className="box1" placeholder="Enter your last name" />
                        </Card2>

                    </Card2>

                    <Card2 id="email">
                        <Label />Email Address:
                        <Inpt id="mail" type="email" className="middle" placeholder="Enter your email" />
                    </Card2>

                    <Card2 id="footer"  >
                        <Card2  >
                            <Label />Password:       
                            <Inpt id="pass" type="Password" className="box1" placeholder="Enter your password " />
                        </Card2>
                        <Card2  >
                            <Label />Confirm Passsword:
                            <Inpt id="confirm" type="Password" className="box1" placeholder="Enter your confirm pass" />
                        </Card2>


                    </Card2>
                    <Para className="sub" text="Use at least 8 characters,with  "  > <br />letter & number </Para>
                    <Card2 id="checked" >
                        <Inpt type="checkbox" />
                        <Para text="I agree to the Terms " ></Para>
                    </Card2>
                    <Card2 id="footer1" >
                        <Button id="btn" text="Creat Account"></Button>
                        <Para className="sub" id="last" text="Already have an account? ">
                            <a href="#">Sign in</a>
                        </Para>
                    </Card2>
                </Card2>
            </Card>



        </>
    );
};

export default Signup;