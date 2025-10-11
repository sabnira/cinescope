import Navbar from "./Navbar";

const Faq = () => {
    return (
        <div className="font-sourceSans bg-black pb-15">
            <Navbar></Navbar>
            <div id="faqs" className="py-8 w-6/12 mx-auto">
                <div className="space-y-2">

                    <h4 data-aos="slide-up" className="text-[#e50914] font-bold text-lg font-gloock m-0">FAQs</h4>
                    <p data-aos="slide-up" className="text-[#e50914] text-4xl pb-6">Answers to Your Movie Questions</p>

                    <div className="collapse collapse-plus border p-2">
                        <input type="radio" name="my-accordion-3" defaultChecked />
                        <div className="collapse-title font-thin text-xl">How do I create an account?</div>
                        <div className="collapse-content text-gray-300">
                            Click on the “Sign Up” button at the top of the page, enter your email, password, and other details, and you’ll have your account ready in seconds.
                        </div>
                    </div>

                    <div className="collapse collapse-plus border p-2">
                        <input type="radio" name="my-accordion-3" />
                        <div className="collapse-title font-thin text-xl">Can I watch movies for free?</div>
                        <div className="collapse-content text-gray-300">
                            Some movies are available for free with ads. For premium and ad-free content, you’ll need a subscription plan.
                        </div>
                    </div>

                    <div className="collapse collapse-plus border p-2">
                        <input type="radio" name="my-accordion-3" />
                        <div className="collapse-title font-thin text-xl">How do I add a movie to my favorites?</div>
                        <div className="collapse-content text-gray-300">
                            Simply click the “Add to Favorites” button on the movie details page. You can view all your favorite movies in the “My Favorites” section.
                        </div>
                    </div>

                    <div className="collapse collapse-plus border p-2">
                        <input type="radio" name="my-accordion-3" />
                        <div className="collapse-title font-thin text-xl">Can I download movies to watch offline?</div>
                        <div className="collapse-content text-gray-300">
                            Yes, if you have a premium plan, you can download movies on supported devices to watch offline anytime.
                        </div>
                    </div>

                    <div className="collapse collapse-plus border p-2">
                        <input type="radio" name="my-accordion-3" />
                        <div className="collapse-title font-thin text-xl">How can I cancel my subscription?</div>
                        <div className="collapse-content text-gray-300">
                            Go to your account settings, select “Manage Subscription,” and click “Cancel Plan.” You’ll still have access until the current billing cycle ends.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Faq;
