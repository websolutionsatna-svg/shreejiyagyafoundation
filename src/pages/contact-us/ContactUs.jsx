import React, { useState } from 'react'
import { Link } from "react-router-dom";
import WhatsappIcon from '../../pages/WhatsappIcon';
import Footer from '../../component/layout/Footer';
import emailjs from "@emailjs/browser";

const ContactUs = () => {

    const [name, setName] = useState("");
    const [mail, setmail] = useState("");
    const [massages, setMassages] = useState("");
    const [number, setNumber] = useState("");
    const [state, setState] = useState("");
    const [subject, setSubject] = useState("");
    const [city, setCity] = useState("");

    const nameChange = (e) => {
        const value = e.target.value;
        setName(value);
    };
    const stateChange = (e) => {
        const value = e.target.value;
        setState(value);
    };
    const cityChange = (e) => {
        const value = e.target.value;
        setCity(value);
    };
    const subjectChange = (e) => {
        const value = e.target.value;
        setSubject(value);
    };
    const numberChange = (e) => {
        const value = e.target.value;
        setNumber(value);
    };

    const mailChange = (e) => {
        const value = e.target.value;
        setmail(value);
    };
    const massagesChange = (e) => {
        const value = e.target.value;
        setMassages(value);
    };


    const sendEmail = (e) => {
        e.preventDefault();
        emailjs
            .sendForm(
                "service_85vncqh",
                "template_sh7wgvk",
                "#myForm",
                "dphUMCkFYP0BZruxu"
            )
            .then(
                function (response) {
                    console.log("SUCCESS!", response.status, response.text);
                    if (response.text === "OK") {
                        setName("");
                        setmail("");
                        setMassages("");
                        setNumber("");
                        setState("");
                        setSubject("");
                        setCity("");

                    }
                },
                function (error) {
                    console.log("FAILED...", error);
                }
            );
    };

    return (
        <>
            <main id="main-content">


                <section className="py-10 md:py-16">
                    <div className="mx-auto max-w-218 w-full px-4">
                        <div className="mbe-6 text-center">
                            <h2 className="text-2xl font-bold text-black">Get in Touch with Us</h2>
                        </div>
                        <div className="grid gap-6 lg:grid-cols-[2fr_312px]" style={{ marginTop: "-70px" }}>

                            {/* Right Contact Cards */}
                            <div className="gap-4 grid lg:grid-cols-1 sm:grid-cols-2">
                                <div className="rounded-xl px-8 py-7.5 shadow-accent-sm">
                                    <span className="text-2xl"><i className="fa-solid fa-location-dot" /></span>
                                    <h3 className="mbs-2 text-base font-bold text-black" style={{ color: "black" }}>Address</h3>
                                    <a href='https://share.google/HkXozzsZAZIpqlMZG' target="_blank">
                                        <p className="mbs-1 text-base text-gray-500">Ranehi, Kothi, Madhya Pradesh 485666, satna, Madhya Pradesh 485666</p>
                                    </a>
                                    <a href='https://share.google/HkXozzsZAZIpqlMZG' target="_blank">
                                        <button type="button" className="inline-flex items-center justify-center gap-1 rounded-full font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-11 px-6 text-sm bg-primary text-white shadow-card hover:bg-brand-500 mbs-4">
                                            Directions
                                        </button>
                                    </a>
                                </div>
                                <div className="rounded-xl px-8 py-7.5 shadow-accent-sm">
                                    <span className="text-2xl"><i className="fa-regular fa-envelope" /></span>
                                    <h3 className="mbs-2 text-base font-bold text-black" style={{ color: "black" }}>Email support</h3>
                                    <p className="mbs-1 text-base text-gray-500">shreejiyagyafoundation@gmail.com</p>
                                    <a href="mailto:shreejiyagyafoundation@gmail.com">
                                        <button type="button" className="inline-flex items-center justify-center gap-1 rounded-full font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-11 px-6 text-sm bg-primary text-white shadow-card hover:bg-brand-500 mbs-4">
                                            Send email
                                        </button>
                                    </a>
                                </div>
                                <div className="rounded-xl px-8 py-7.5 shadow-accent-sm">
                                    <span className="text-2xl"><i className="fa-regular fa-phone" /></span>
                                    <h3 className="mbs-2 text-base font-bold text-black" style={{ color: "black" }}>Call us</h3>
                                    <p className="mbs-1 text-base text-gray-500">+91- 9621215156</p>
                                    <a href="tel:+91-9621215156">
                                        <button type="button" className="inline-flex items-center justify-center gap-1 rounded-full font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-11 px-6 text-sm bg-primary text-white shadow-card hover:bg-brand-500 mbs-4">
                                            Call now
                                        </button>
                                    </a>
                                </div>
                                <div className="flex items-center rounded-xl gap-3 px-8 py-7.5 shadow-accent-sm">
                                    <h3 className="text-base font-bold text-black" style={{ color: "black" }}>Follow Us :</h3>
                                    <div className="flex items-center gap-4">

                                        <Link aria-label="Email" to="https://www.facebook.com/share/1ZKsq613Td/" target="_blank" className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                                            <span className="text-sm"><i className="fa-brands fa-facebook-f" /></span>
                                        </Link>
                                        <Link aria-label="Messenger" to="https://youtube.com/@gauravdwivedi8481?si=dbBa-tTY3nBtx6nE" target="_blank" className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                                            <span className="text-sm"><i className="fa-brands fa-youtube" /></span>
                                        </Link>
                                        <Link aria-label="Brands" to="https://www.instagram.com/gaurav_sharan_ji_maharaj_?lqvp=MW9lYzBvZ291eGNlcA==" target="_blank" className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                                            <span className="text-sm"><i className="fa-brands fa-instagram" /></span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            {/* Left Form */}
                            <div className="rounded-xl bg-white px-8 py-10 shadow-accent-sm">
                                <form className="space-y-6">
                                    <div className="grid gap-4 md:grid-cols-4">
                                        {/* <div>
                                            <label htmlFor="fastname" className="mbe-3 block text-[15px] leading-normal font-semibold text-black" style={{color:"black"}}>Your First Name<span className="text-danger-strong">*</span>
                                            </label>
                                            <input type="text" id="fastname" className="h-12 w-full rounded-full border-2 border-gray-200 px-5 py-3 outline-none transition focus:border-primary" />
                                        </div> */}
                                        <div>
                                            <label htmlFor="lastname" className="mbe-3 block text-[15px] leading-normal font-semibold text-black" style={{ color: "black" }}>Your Full Name<span className="text-danger-strong">*</span>
                                            </label>
                                            <input type="text" id="lastname" className="h-12 w-full rounded-full border-2 border-gray-200 px-5 py-3 outline-none transition focus:border-primary" />
                                        </div>
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="mbe-3 block text-[15px] leading-normal font-semibold text-black" style={{ color: "black" }}>Your Email<span className="text-danger-strong">*</span>
                                        </label>
                                        <input type="email" id="email" className="h-12 w-full rounded-full border-2 border-gray-200 px-5 py-3 outline-none transition focus:border-primary" />
                                    </div>
                                    {/* <div>
                                        <label htmlFor="contactreason" className="mbe-3 block text-[15px] leading-normal font-semibold text-black" style={{color:"black"}}>Reason of Contact</label>
                                        <input type="text" id="contactreason" className="h-12 w-full rounded-full mbe-7 border-2 border-gray-200 px-5 py-3 outline-none transition focus:border-primary" />
                                    </div> */}
                                    <div>
                                        <label htmlFor="message" className="mbe-3 block text-[15px] leading-normal font-semibold text-black" style={{ color: "black" }}>Your Message</label>
                                        <textarea rows={6} id="message" className="w-full rounded-lg border-2 border-gray-200 px-4 py-3 outline-none transition focus:border-primary" defaultValue={""} />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <label className="inline-flex cursor-pointer items-center gap-3">
                                            <input type="checkbox" className="peer sr-only" />
                                            <span className="flex h-5 w-5 items-center justify-center rounded border border-gray-300 bg-white transition peer-checked:border-pink-600 peer-checked:bg-pink-600 [&_svg]:scale-0 [&_svg]:transition peer-checked:[&_svg]:scale-100">
                                                <svg className="h-3 w-3 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none">
                                                    <title>Checkbox Checked</title>
                                                    <path d="M13.333 4L6 11.333 2.667 8" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <span className="text-sm text-gray-700">I agree to receive other communication messages.</span>
                                        </label>
                                    </div>
                                    <a to='/'>
                                        <button type="submit" className="inline-flex items-center justify-center gap-1 rounded-full font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-12 px-6 text-base bg-primary text-white shadow-card hover:bg-brand-500 w-full">
                                            <i className="far fa-paper-plane" aria-hidden="true" />
                                            Send Message
                                        </button>
                                    </a>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="pbs-10 md:pbs-16" aria-labelledby="contact-map-title">
                    <h2 id="contact-map-title" className="sr-only">Store location map</h2>
                    <div className="container">
                        <div className="mapouter"><div className="gmap_canvas"><iframe className="gmap_iframe" width="100%" frameBorder={0} scrolling="no" marginHeight={0} marginWidth={0} src="https://maps.google.com/maps?width=1600&height=400&hl=en&q=Shreeji yagya foundation Ranehi, Kothi, Madhya Pradesh 485666, India&t=&z=14&ie=UTF8&iwloc=B&output=embed" /><a href="https://embed-googlemap.com">embed-googlemap.com</a></div><style dangerouslySetInnerHTML={{ __html: ".mapouter{position:relative;text-align:right;width:100%;height:400px;}.gmap_canvas {overflow:hidden;background:none!important;width:100%;height:400px;}.gmap_iframe {height:400px!important;}" }} /></div>
                    </div>
                </section>
            </main>





        </>
    )
}

export default ContactUs