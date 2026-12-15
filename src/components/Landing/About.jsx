
import '../../forcss/about.css';
import Button from "../../main components/button";
import Card from "../../main components/Carrd";
import Card2 from "../../main components/Card";
import Para from "../../main components/Para";
import { useState } from "react";
import { useNavigate } from "react-router-dom";





const About = () => {

    const navigate = useNavigate();

    const [current, setCurrent] = useState(0);


    const next = () => {

        if (current < 2) {
            setCurrent(current + 1);
        }

    };


    const previous = () => {

        if (current > 0) {
            setCurrent(current - 1);
        }

    };


    return (

        <>

            <Card id="about">

                <Card>

                    <h1>
                        Launch your web tech <br />
                        practice site in minutes
                    </h1>

                    <Para id="para">A clean, modern starter template with Login, Signup,
                        <br />  Dashboard, Profile and Logout pages using only HTML/CSS/
                        <br /> JS and browser localStorage. Perfect for learning and
                        <br />practicing web development fundamentals.
                    </Para>

                    <Button id="sign" text="Sign Up"  onclick={() => navigate("/signup")}/>
                     
                 

                    <Button id="login" text=" I already have an account" onclick={() => navigate("/login")} />
                       
                 

                </Card>


                <Card id="slider">

                    {/* Previous button */}

                    <button
                        className="prev"
                        onClick={previous}
                    >
                        ‹
                    </button>


                    {/* Slides */}

                    <Card2
                        className="slides"
                        style={{
                            transform: `translateX(-${current * 100}%)`
                        }}
                    >

                        {/* Slide 1 */}

                        <Card2 className="slider1">

                            <h2>Complete Auth Flow</h2>

                            <Para>
                                Beautiful dark/light mode with smooth <br />
                                transitions, persisted across all pages and <br />
                                sessions.
                            </Para>

                        </Card2>


                        {/* Slide 2 */}

                        <Card2 className="slider1">

                            <h2>Create Your Account</h2>

                            <Para>
                                Create your account easily and start <br />
                                practicing web technology with your <br />
                                own dashboard.
                            </Para>

                        </Card2>


                        {/* Slide 3 */}

                        <Card2 className="slider1">

                            <h2>Welcome Back</h2>

                            <Para>
                                Login to your account and continue <br />
                                your web technology practice <br />
                                anytime.
                            </Para>

                        </Card2>

                    </Card2>


                    {/* Next button */}

                    <button
                        className="next"
                        onClick={next}
                    >
                        ›
                    </button>


                    {/* Dots */}

                    <Card2 className="dots">

                        <span
                            className={current === 0 ? "dot active" : "dot"}
                        ></span>

                        <span
                            className={current === 1 ? "dot active" : "dot"}
                        ></span>

                        <span
                            className={current === 2 ? "dot active" : "dot"}
                        ></span>

                    </Card2>

                </Card>

            </Card>

        </>

    );
};

export default About;