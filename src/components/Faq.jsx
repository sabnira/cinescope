import Navbar from "./Navbar";


const Faq = () => {
    return (
        <div className="bg-black">
            <Navbar></Navbar>


            <div
                className="hero h-[500px]"
                style={{
                    backgroundImage:
                        "url(https://i.ibb.co.com/TqhgmfhN/BD-en-20250929-TRIFECTA-perspective-59341fa1-2d0f-4438-9792-b94df07773a4-large.jpg)",
                }}
            >
                <div className="hero-overlay"></div>
                <div className="hero-content text-neutral-content text-center">

                    <div tabIndex={0} className="collapse collapse-arrow bg-base-100 border-base-300 border">
                        <div className="collapse-title font-semibold after:start-5 after:end-auto pe-4 ps-12">How do I create an account?</div>
                        <div className="collapse-content text-sm">
                            Click the "Sign Up" button in the top right corner and follow the registration process.
                        </div>
                    </div>
                    
                </div>
            </div>

        </div>
    );
};

export default Faq;