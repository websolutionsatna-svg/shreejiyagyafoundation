import React from 'react'
import { Link } from "react-router-dom";


const Gallery = () => {
    return (
        <>
            <div class="py-5 md:py-8">
                <div class="container">
                    <nav class="flex min-w-0" aria-label="Breadcrumb">
                        <ol class="inline-flex items-center gap-1 md:gap-2 rtl:space-x-reverse flex-wrap">
                            <li class="inline-flex items-center">
                                <Link to="/" class="inline-flex shrink-0 items-center text-sm font-medium text-black hover:text-fg-brand" style={{ color: "black" }}>Home
                                </Link>
                            </li>
                            <li class="inline-flex items-center">
                                <i class="fa-regular fa-angle-right me-2.5 shrink-0 text-sm" aria-hidden="true"></i>

                                <span aria-current="page" class="text-sm font-medium text-copy-muted inline-flex items-center" style={{ color: "#fa7c46" }}>Our Gallery
                                </span>
                            </li>
                        </ol>
                    </nav>
                </div>
            </div>

            <section className="relative overflow-hidden bg-brand-300 py-10 md:py-16" aria-labelledby="weekly-promotions-title">
                <img src="../assets/svgs/diagonal-stripe-overlay.svg" alt className="pointer-events-none absolute inset-x-0 inset-bs-0 h-full w-full object-cover" />
                <div className="container relative z-1">
                    <h2 id="weekly-promotions-title" className="mbe-6 text-center text-xl font-bold leading-snug text-primary sm:text-2xl">
                        Our Gallery
                    </h2>
                    <div className="grid grid-cols-1 gap-x-3 gap-y-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803705/7.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                        <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803705/2.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>

                        <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803707/19.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                        <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803707/15.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803709/30.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803708/28.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803708/26.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803708/25.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803708/24.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803708/22.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803708/23.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803707/21.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803707/20.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803706/13.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803706/11.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803706/10.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803706/8.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803705/4.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803706/9.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803705/7.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803705/5.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803707/14_-_Copy.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795803706/12.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1795794721/Vibrant_Hindu_Puja_Floral_Altar_1.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                            {/* <div className="mbs-4 sm:mbs-6">
                                <h3 className="mbs-3 text-base font-semibold leading-snug text-black sm:mbs-4">
                                    <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary" style={{color:"#c60000"}}>
                                        Price Drop Buy Now – Must Buy
                                    </a>
                                </h3>
                                <a to="../pages/promotions-single.html" className="inline-flex items-center justify-center rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-9 px-4.75 py-2 text-xs bg-brand-200 text-primary hover:bg-primary hover:text-white mbs-3 font-semibold gap-1 shrink-0">
                                    View Offer
                                    <i className="fa-sharp fa-regular fa-arrow-up-right text-sm" aria-hidden="true" />
                                </a>
                            </div> */}
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797356417/maa.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407376/81.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407376/86.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407376/82.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407376/83.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407377/87.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407377/85.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407377/89.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407377/84.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407378/92.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407378/95.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407378/93.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407378/96.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407379/98.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407379/99.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407379/97.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407380/100.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407380/101.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407381/103.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407381/102.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407381/104.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407381/105.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1796896617/77.jpg" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                         <article className="h-full overflow-hidden rounded-xl bg-white p-3 shadow-accent sm:p-4 sm:pbe-6">
                            <a to="../pages/promotions-single.html" className="block overflow-hidden rounded-lg">
                                <img src="https://res.cloudinary.com/v1o0fjlv/image/upload/v1797407383/106.webp" alt="Price drop promotion flyer" className="aspect-square w-full object-cover transition-transform duration-300 hover:scale-[1.02]" loading="lazy" />
                            </a>
                        </article>
                        
                    </div>
                </div>
            </section>




        </>
    )
}

export default Gallery