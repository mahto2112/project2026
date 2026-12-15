import Card from "../../main components/Carrd";
import Para from "../../main components/Para";
import Card2 from "../../main components/Card"
import "../../forcss/services.css";



const Services = () => {
    return (
        <>
            <Card id="services">
                <h1>About The Project</h1>
                <Para>
                    The compThis comprehensive template is designed for students and developers to practice modern <br />
                    web fundamentals—responsive layouts, accessible forms, client-side state management, and <br />
                    component architecture—without frameworks or complex build processes.

                </Para>
                <Card2 id="services1">
                    <Card2 className="modern">
                        Single-file pages you can open directly in any modern browser
                    </Card2>

                    <Card2 className="modern">
                        Single-file pages you can open directly in any modern browser
                    </Card2>

                    <Card2 className="modern">
                        Single-file pages you can open directly in any modern browser
                    </Card2>

                    <Card2 className="modern">
                        Single-file pages you can open directly in any modern browser
                    </Card2>

                    <Card2 className="modern">
                        Single-file pages you can open directly in any modern browser
                    </Card2>

                    <Card2 className="modern">
                        Single-file pages you can open directly in any modern browser
                    </Card2>

                  

                </Card2>
            </Card>
        </>

    );
};
export default Services;