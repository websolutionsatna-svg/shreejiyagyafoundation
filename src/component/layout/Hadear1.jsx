import React, { useState } from 'react';
import { BsFacebook, BsInstagram, BsLinkedin, BsTwitter, BsYoutube } from 'react-icons/bs';
import { GiHamburgerMenu } from 'react-icons/gi';
import { IoMdClose } from 'react-icons/io';
import { Link } from 'react-router-dom';


const Hadear1 = () => {
    const [ismobile, setIsmobile] = useState(0);
    return (
        <>
            <header className="w-full bg-white" data-sticky-header>
                <div className="bg-white transition-[box-shadow,transform] duration-300 ease-out data-[sticky=true]:fixed data-[sticky=true]:inset-s-0 data-[sticky=true]:inset-e-0 data-[sticky=true]:inset-bs-0 data-[sticky=true]:z-50 data-[sticky=true]:shadow-[0_6px_20px_rgba(0,0,0,0.06)]" data-sticky-wrap data-sticky="true">
                    <div className="border-be border-gray-200 py-3 2xl:py-6">
                        {/* Mobile */}
                        <div className="container-header flex flex-col gap-4 lg:hidden">
                            <div className="flex min-w-0 items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5">
                                    <button type="button" data-dialog-open="mobile-menu" className="flex items-center justify-center py-2.5 text-gray-500" aria-label="Open menu">
                                        <i className="fa-solid fa-bars text-xl" aria-hidden="true" />
                                    </button>
                                    <a to="../index.html" className="inline-flex shrink-0">
                                        <img src="../assets/img/ssgumachinerypvtltd.png" alt="Grocery store home" className="w-30 object-cover" />
                                    </a>
                                </div>
                                <div className="flex min-w-0 flex-1 items-center justify-end gap-1 sm:gap-1.5">
                                    {/* ===== DROPDOWN: DELIVERY LOCATION ===== */}
                                    <div className="group/dd relative shrink-0" data-dropdown data-dropdown-portal="true" data-dropdown-align="right" data-saved="false" data-open="false">
                                        <Link to="https://share.google/ScRnelZQyebKfz84r" target='_blank'>
                                            <button type="button" className="flex min-w-0 items-center gap-2 transition-transform duration-200 ease-out active:scale-[0.98]" data-dropdown-trigger aria-haspopup="dialog" aria-expanded="false" aria-label="Change delivery location">
                                                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600 transition-[background-color,color,transform] duration-200 ease-out group-data-[open=true]/dd:bg-brand-200 group-data-[open=true]/dd:text-primary group-data-[open=true]/dd:scale-[1.04] group-hover/dd:bg-brand-200 group-hover/dd:text-primary sm:size-9" data-delivery-dropdown-trigger-icon>
                                                    <i className="fa-regular fa-location-dot text-sm" aria-hidden="true" />
                                                </span>
                                                <span className="hidden min-w-0 max-w-24 truncate text-sm font-medium text-gray-600 transition-colors duration-200 ease-out group-data-[open=true]/dd:text-primary group-hover/dd:text-primary xl:block 2xl:max-w-40" data-delivery-dropdown-trigger-label data-delivery-location-value data-saved="false" title="Select delivery location">Select delivery location</span>
                                            </button>
                                        </Link>
                                        <div className="group/location m-0 w-[calc(100vw-2rem)] max-w-[calc(100vw-2rem)] md:w-[min(calc(100vw-2rem),30.5rem)] md:max-w-122 rounded-2xl border border-gray-200 bg-white p-4 pbe-6 shadow-xl" data-delivery-location data-delivery-dropdown-panel data-searching="false" data-dropdown-menu popover="manual" role="dialog" aria-label="Select delivery location">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex min-w-0 flex-1 items-center gap-1.5">
                                                    <i className="fa-regular fa-location-dot shrink-0 text-base text-gray-600" aria-hidden="true" />
                                                    <h3 className="truncate text-base font-bold leading-snug text-gray-600">
                                                        Select Delivery Location
                                                    </h3>
                                                </div>
                                                <button type="button" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-200 text-gray-600 transition-colors hover:bg-brand-300" data-dropdown-close aria-label="Close delivery location">
                                                    <i className="fa-solid fa-xmark text-sm" aria-hidden="true" />
                                                </button>
                                            </div>
                                            <input type="search" className="mbs-4 h-12 w-full rounded-full border-2 border-gray-200 bg-white px-4 py-2 text-sm text-gray-600 outline-none transition-colors placeholder:text-gray-400 focus:border-primary" placeholder="Search by area, street name, pin code" aria-label="Search delivery location" autoComplete="off" data-delivery-location-search />
                                            <button type="button" className="mbs-4 flex w-full items-center gap-3 text-start group-data-[searching=true]/location:hidden" data-delivery-location-current>
                                                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-200 text-primary"><i className="fa-solid fa-location-crosshairs text-sm" aria-hidden="true" />
                                                </span>
                                                <span className="text-sm font-semibold text-gray-600" data-delivery-location-current-label>Use my current location</span>
                                            </button>
                                            <div className="mbs-4 hidden group-data-[searching=true]/location:block">
                                                <p className="text-sm font-bold text-gray-600" data-delivery-location-results-label>
                                                    Showing results
                                                </p>
                                                <ul className="mbs-3 space-y-2.5 empty:hidden" role="listbox" aria-label="Location suggestions" data-delivery-location-results />
                                                <p className="mbs-3 hidden text-sm text-gray-400 data-[visible=true]:block" data-delivery-location-empty data-visible="false">
                                                    No locations found. Try a different search.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    {/* ===== DROPDOWN: DELIVERY SCHEDULE ===== */}
                                    <div className="group/dd relative shrink-0" data-dropdown data-dropdown-portal="true" data-dropdown-align="right" data-scheduled="true" data-open="false">
                                        <Link to="https://www.youtube.com/channel/UCRje5pryt-YwblPN0J7k4aA" target='_blank'>
                                            <button type="button" className="flex min-w-0 items-center gap-2 transition-transform duration-200 ease-out active:scale-[0.98]" data-dropdown-trigger aria-haspopup="dialog" aria-expanded="false" aria-label="Change delivery time">
                                                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600 transition-[background-color,color,transform] duration-200 ease-out group-data-[open=true]/dd:bg-brand-200 group-data-[open=true]/dd:text-primary group-data-[open=true]/dd:scale-[1.04] group-hover/dd:bg-brand-200 group-hover/dd:text-primary sm:size-9" data-delivery-dropdown-trigger-icon>
                                                    <i className="fa-brands fa-youtube text-sm" aria-hidden="true" />
                                                </span>
                                                <span className="hidden min-w-0 max-w-45 truncate text-sm font-medium text-gray-600 transition-colors duration-200 ease-out group-data-[open=true]/dd:text-primary group-hover/dd:text-primary xl:block" data-delivery-dropdown-trigger-label data-delivery-schedule-value title="Mon → Sat | 10:00 PM – 6:00 PM">Mon → Sat | 10:00 PM – 6:00 PM</span>
                                            </button>
                                        </Link>
                                        <div className="group/schedule m-0 w-[calc(100vw-2rem)] max-w-[calc(100vw-2rem)] md:w-[min(calc(100vw-2rem),21rem)] md:max-w-84 rounded-lg bg-white p-3 shadow-[0_4px_30px_10px_rgba(0,0,0,0.05)]" data-delivery-schedule data-delivery-dropdown-panel data-dropdown-menu popover="manual" role="dialog" aria-label="Select delivery date and time">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="flex min-w-0 flex-1 items-center gap-1.5">
                                                    <i className="fa-sharp fa-regular fa-clock shrink-0 text-base text-gray-600" aria-hidden="true" />
                                                    <h3 className="truncate text-sm font-semibold leading-[1.46] text-gray-600 sm:text-base">
                                                        Select a date and time
                                                    </h3>
                                                </div>
                                                <button type="button" className="-me-1.5 -mbs-1.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#F1F1F1] text-[#828282] transition-colors hover:bg-brand-300" data-dropdown-close aria-label="Close delivery schedule">
                                                    <i className="fa-solid fa-xmark text-sm" aria-hidden="true" />
                                                </button>
                                            </div>
                                            <div className="py-4 border-be border-be-[#EEEEEE] mbe-4 flex items-center justify-between gap-1">
                                                <button type="button" className="inline-flex size-7.5 shrink-0 items-center justify-center rounded-full border border-[#F3F3F3] bg-[#F5F5F5] text-[#999999] transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40" data-delivery-schedule-prev aria-label="Show earlier dates" disabled>
                                                    <i className="fa-sharp fa-regular fa-chevron-left text-sm" aria-hidden="true" />
                                                </button>
                                                <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto hide-scrollbar scroll-smooth" data-delivery-schedule-dates role="listbox" aria-label="Delivery dates"><button type="button" data-delivery-schedule-date data-day-label="Tue" data-date-index={0} data-date-key="2026-10-06" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="true" data-active="true"><span className="text-xs font-medium leading-[1.33]">Current</span><span className="text-xl font-medium leading-none">06</span></button><button type="button" data-delivery-schedule-date data-day-label="Wed" data-date-index={1} data-date-key="2026-10-07" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Wed</span><span className="text-xl font-medium leading-none">07</span></button><button type="button" data-delivery-schedule-date data-day-label="Thu" data-date-index={2} data-date-key="2026-10-08" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Thu</span><span className="text-xl font-medium leading-none">08</span></button><button type="button" data-delivery-schedule-date data-day-label="Fri" data-date-index={3} data-date-key="2026-10-09" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Fri</span><span className="text-xl font-medium leading-none">09</span></button><button type="button" data-delivery-schedule-date data-day-label="Sat" data-date-label={10} data-date-index={4} data-date-key="2026-10-10" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Sat</span><span className="text-xl font-medium leading-none">10</span></button><button type="button" data-delivery-schedule-date data-day-label="Sun" data-date-label={11} data-date-index={5} data-date-key="2026-10-11" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Sun</span><span className="text-xl font-medium leading-none">11</span></button><button type="button" data-delivery-schedule-date data-day-label="Mon" data-date-label={12} data-date-index={6} data-date-key="2026-10-12" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Mon</span><span className="text-xl font-medium leading-none">12</span></button><button type="button" data-delivery-schedule-date data-day-label="Tue" data-date-label={13} data-date-index={7} data-date-key="2026-10-13" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Tue</span><span className="text-xl font-medium leading-none">13</span></button><button type="button" data-delivery-schedule-date data-day-label="Wed" data-date-label={14} data-date-index={8} data-date-key="2026-10-14" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Wed</span><span className="text-xl font-medium leading-none">14</span></button><button type="button" data-delivery-schedule-date data-day-label="Thu" data-date-label={15} data-date-index={9} data-date-key="2026-10-15" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Thu</span><span className="text-xl font-medium leading-none">15</span></button><button type="button" data-delivery-schedule-date data-day-label="Fri" data-date-label={16} data-date-index={10} data-date-key="2026-10-16" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Fri</span><span className="text-xl font-medium leading-none">16</span></button><button type="button" data-delivery-schedule-date data-day-label="Sat" data-date-label={17} data-date-index={11} data-date-key="2026-10-17" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Sat</span><span className="text-xl font-medium leading-none">17</span></button><button type="button" data-delivery-schedule-date data-day-label="Sun" data-date-label={18} data-date-index={12} data-date-key="2026-10-18" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Sun</span><span className="text-xl font-medium leading-none">18</span></button><button type="button" data-delivery-schedule-date data-day-label="Mon" data-date-label={19} data-date-index={13} data-date-key="2026-10-19" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Mon</span><span className="text-xl font-medium leading-none">19</span></button></div>
                                                <button type="button" className="inline-flex size-7.5 shrink-0 items-center justify-center rounded-full border border-[#F3F3F3] bg-[#F5F5F5] text-[#999999] transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40" data-delivery-schedule-next aria-label="Show later dates" disabled>
                                                    <i className="fa-sharp fa-regular fa-chevron-right text-sm" aria-hidden="true" />
                                                </button>
                                            </div>
                                            <div className="flex max-h-50 flex-col overflow-y-auto hide-scrollbar" data-delivery-schedule-times role="listbox" aria-label="Delivery times"><button type="button" data-delivery-schedule-time data-time-label="Standard" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">Standard</button><button type="button" data-delivery-schedule-time data-time-label="12:15 PM - 12:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">12:15 PM - 12:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="12:30 PM - 12:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">12:30 PM - 12:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="12:45 PM - 1:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">12:45 PM - 1:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="1:00 PM - 1:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">1:00 PM - 1:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="1:15 PM - 1:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">1:15 PM - 1:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="1:30 PM - 1:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">1:30 PM - 1:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="1:45 PM - 2:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">1:45 PM - 2:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="2:00 PM - 2:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">2:00 PM - 2:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="2:15 PM - 2:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">2:15 PM - 2:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="2:30 PM - 2:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">2:30 PM - 2:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="2:45 PM - 3:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">2:45 PM - 3:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="3:00 PM - 3:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">3:00 PM - 3:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="3:15 PM - 3:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">3:15 PM - 3:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="3:30 PM - 3:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">3:30 PM - 3:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="3:45 PM - 4:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="true" data-active="true">3:45 PM - 4:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="4:00 PM - 4:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">4:00 PM - 4:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="4:15 PM - 4:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">4:15 PM - 4:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="4:30 PM - 4:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">4:30 PM - 4:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="4:45 PM - 5:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">4:45 PM - 5:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="5:00 PM - 5:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">5:00 PM - 5:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="5:15 PM - 5:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">5:15 PM - 5:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="5:30 PM - 5:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">5:30 PM - 5:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="5:45 PM - 6:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">5:45 PM - 6:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="6:00 PM - 6:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">6:00 PM - 6:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="6:15 PM - 6:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">6:15 PM - 6:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="6:30 PM - 6:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">6:30 PM - 6:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="6:45 PM - 7:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">6:45 PM - 7:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="7:00 PM - 7:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">7:00 PM - 7:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="7:15 PM - 7:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">7:15 PM - 7:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="7:30 PM - 7:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">7:30 PM - 7:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="7:45 PM - 8:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">7:45 PM - 8:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="8:00 PM - 8:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">8:00 PM - 8:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="8:15 PM - 8:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">8:15 PM - 8:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="8:30 PM - 8:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">8:30 PM - 8:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="8:45 PM - 9:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">8:45 PM - 9:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="9:00 PM - 9:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">9:00 PM - 9:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="9:15 PM - 9:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">9:15 PM - 9:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="9:30 PM - 9:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">9:30 PM - 9:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="9:45 PM - 10:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">9:45 PM - 10:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="10:00 PM - 10:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">10:00 PM - 10:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="10:15 PM - 10:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">10:15 PM - 10:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="10:30 PM - 10:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">10:30 PM - 10:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="10:45 PM - 11:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">10:45 PM - 11:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="11:00 PM - 11:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">11:00 PM - 11:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="11:15 PM - 11:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">11:15 PM - 11:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="11:30 PM - 11:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">11:30 PM - 11:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="11:45 PM - 12:00 AM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">11:45 PM - 12:00 AM</button><button type="button" data-delivery-schedule-time data-time-label="12:00 AM - 12:15 AM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">12:00 AM - 12:15 AM</button></div>
                                            <button type="button" className="inline-flex items-center justify-center gap-1 rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-10 px-4 text-sm bg-primary text-white shadow-card hover:bg-brand-500 mbs-3 w-full font-semibold" data-delivery-schedule-confirm>
                                                Select time &amp; date
                                            </button>
                                        </div>
                                    </div>
                                    <Link to="https://www.facebook.com/ssgu.machinerypvtltd/" target='_blank'>
                                        <button type="button" data-dialog-open="login-modal" className="group/button flex shrink-0 items-center gap-2" aria-label="Log in or register">
                                            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600 transition-colors group-hover/button:bg-brand-200 group-hover/button:text-primary">
                                                <i className="fa-brands fa-facebook fa-sharp text-sm" aria-hidden="true" />
                                            </span>
                                            <span className="hidden whitespace-nowrap text-sm font-medium text-gray-600 transition-colors 2xl:inline group-hover/button:text-primary">Log In/Register</span>
                                        </button>
                                    </Link>
                                    <Link to="https://www.instagram.com/ssgu_machinery_pvtltd/" target='_blank'>
                                    <button type="button" data-dialog-open="mini-cart-drawer" className="flex shrink-0 items-center gap-2" aria-label="Open cart">
                                        <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600">
                                           <i className="fa-brands fa-sharp fa-instagram text-sm" aria-hidden="true" />
                                        </span>
                                        <span className="hidden whitespace-nowrap text-sm font-medium text-gray-600 2xl:inline">Total $0</span>
                                    </button>
                                    </Link>
                                </div>
                            </div>
                            {/* <form role="search" className="flex w-full min-w-0 items-center overflow-hidden rounded-full border-2 border-gray-200 bg-gray-50">
                                <div className="menu-dropdown group/dd relative flex min-w-0 shrink-0 items-center gap-1.5 max-w-[40%]" data-dropdown data-dropdown-portal data-menu-dropdown data-open="false">
                                    <button type="button" data-dropdown-trigger aria-haspopup="menu" aria-expanded="false" aria-controls="header-categories-menu-mobile" className="relative z-1 flex flex-1 h-10.5 min-w-0 max-w-full items-center gap-1.5 border-e-2 border-gray-200 px-3 md:px-4 py-0 text-xs font-medium text-primary transition-colors hover:text-brand-500 md:text-sm">
                                        <span className="min-w-0 truncate xl:overflow-visible" data-menu-dropdown-value>All Categories</span>
                                        <i className="fa-solid fa-chevron-down shrink-0 text-[10px] text-inherit transition-transform group-data-[open=true]/dd:rotate-180" aria-hidden="true" />
                                    </button>
                                    <div id="header-categories-menu-mobile" popover="manual" data-dropdown-menu data-menu-dropdown-menu role="menu" aria-label="Product categories" className="m-0 min-w-48 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white text-sm text-black shadow-lg">
                                        <button type="button" role="menuitemradio" aria-checked="true" data-menu-dropdown-option data-active="true" className="block w-full cursor-pointer border-0 bg-transparent px-4 py-2 text-start text-sm font-medium leading-5 text-inherit transition-colors hover:bg-gray-50 hover:text-primary data-[active=true]:bg-brand-200 data-[active=true]:text-primary">
                                            All Categories
                                        </button>
                                        <button type="button" role="menuitemradio" aria-checked="false" data-menu-dropdown-option className="block w-full cursor-pointer border-0 bg-transparent px-4 py-2 text-start text-sm font-medium leading-5 text-inherit transition-colors hover:bg-gray-50 hover:text-primary data-[active=true]:bg-brand-200 data-[active=true]:text-primary" data-active="false">
                                            Fresh Fruits
                                        </button>
                                        <button type="button" role="menuitemradio" aria-checked="false" data-menu-dropdown-option className="block w-full cursor-pointer border-0 bg-transparent px-4 py-2 text-start text-sm font-medium leading-5 text-inherit transition-colors hover:bg-gray-50 hover:text-primary data-[active=true]:bg-brand-200 data-[active=true]:text-primary" data-active="false">
                                            Meat &amp; Seafood
                                        </button>
                                        <button type="button" role="menuitemradio" aria-checked="false" data-menu-dropdown-option className="block w-full cursor-pointer border-0 bg-transparent px-4 py-2 text-start text-sm font-medium leading-5 text-inherit transition-colors hover:bg-gray-50 hover:text-primary data-[active=true]:bg-brand-200 data-[active=true]:text-primary" data-active="false">
                                            Dairy &amp; Eggs
                                        </button>
                                        <button type="button" role="menuitemradio" aria-checked="false" data-menu-dropdown-option className="block w-full cursor-pointer border-0 bg-transparent px-4 py-2 text-start text-sm font-medium leading-5 text-inherit transition-colors hover:bg-gray-50 hover:text-primary data-[active=true]:bg-brand-200 data-[active=true]:text-primary" data-active="false">
                                            Promotions
                                        </button>
                                    </div>
                                </div>
                                <label htmlFor="header-search-mobile" className="flex h-10.5 min-w-0 flex-1 items-center justify-between gap-2 ps-3 pe-2 xl:gap-3 xl:ps-4">
                                    <span className="sr-only">Search products</span>
                                    <input type="search" id="header-search-mobile" name="q" autoComplete="off" placeholder="Try &quot;things for Nigerian meat pie&quot;" className="min-w-0 flex-1 bg-transparent text-sm text-gray-600 outline-none placeholder:text-gray-400 xl:text-[15px]" />
                                    <span className="flex size-7.5 shrink-0 items-center justify-center rounded-full bg-search-pill text-white" aria-hidden="true">
                                        <i className="fa-sharp fa-regular fa-magnifying-glass text-primary text-sm" aria-hidden="true" />
                                    </span>
                                </label>
                            </form> */}
                        </div>
                        {/* Desktop */}
                        <div className="container-header hidden min-w-0 items-center justify-between gap-3 lg:flex xl:gap-6">
                            <div className="flex shrink-0 items-center gap-3 xl:gap-4 3xl:gap-8">
                                <button type="button" data-dialog-open="mobile-menu" className="flex items-center justify-center py-2.5 text-gray-500 lg:hidden" aria-label="Open menu">
                                    <i className="fa-solid fa-bars text-xl" aria-hidden="true" />
                                </button>
                                {/* <button type="button" data-dialog-open="shop-canvas" className="size-9 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600 hidden lg:flex" aria-label="Open shop list">
                                    <i className="fa-solid fa-bars" aria-hidden="true" />
                                </button> */}
                                <a to="../index.html" className="inline-flex shrink-0">
                                    <img src="../assets/img/ssgumachinerypvtltd.png" alt="Grocery store home" className="w-34.5 object-cover" />
                                </a>
                            </div>
                            <div className="flex min-w-0 flex-1 justify-center lg:max-w-col xl:max-w-search-sm">
                                {/* <form role="search" className="flex w-full min-w-0 items-center overflow-hidden rounded-full border-2 border-gray-200 bg-gray-50">
                                    <div className="menu-dropdown group/dd relative flex min-w-0 shrink-0 items-center gap-1.5 max-w-[40%]" data-dropdown data-dropdown-portal data-menu-dropdown data-open="false">
                                        <button type="button" data-dropdown-trigger aria-haspopup="menu" aria-expanded="false" aria-controls="header-categories-menu" className="relative z-1 flex flex-1 h-10.5 min-w-0 max-w-full items-center gap-1.5 border-e-2 border-gray-200 px-3 md:px-4 py-0 text-xs font-medium text-primary transition-colors hover:text-brand-500 md:text-sm">
                                            <span className="min-w-0 truncate xl:overflow-visible" data-menu-dropdown-value>All Categories</span>
                                            <i className="fa-solid fa-chevron-down shrink-0 text-[10px] text-inherit transition-transform group-data-[open=true]/dd:rotate-180" aria-hidden="true" />
                                        </button>
                                        <div id="header-categories-menu" popover="manual" data-dropdown-menu data-menu-dropdown-menu role="menu" aria-label="Product categories" className="m-0 min-w-48 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white text-sm text-black shadow-lg">
                                            <button type="button" role="menuitemradio" aria-checked="true" data-menu-dropdown-option data-active="true" className="block w-full cursor-pointer border-0 bg-transparent px-4 py-2 text-start text-sm font-medium leading-5 text-inherit transition-colors hover:bg-gray-50 hover:text-primary data-[active=true]:bg-brand-200 data-[active=true]:text-primary">
                                                All Categories
                                            </button>
                                            <button type="button" role="menuitemradio" aria-checked="false" data-menu-dropdown-option className="block w-full cursor-pointer border-0 bg-transparent px-4 py-2 text-start text-sm font-medium leading-5 text-inherit transition-colors hover:bg-gray-50 hover:text-primary data-[active=true]:bg-brand-200 data-[active=true]:text-primary" data-active="false">
                                                Fresh Fruits
                                            </button>
                                            <button type="button" role="menuitemradio" aria-checked="false" data-menu-dropdown-option className="block w-full cursor-pointer border-0 bg-transparent px-4 py-2 text-start text-sm font-medium leading-5 text-inherit transition-colors hover:bg-gray-50 hover:text-primary data-[active=true]:bg-brand-200 data-[active=true]:text-primary" data-active="false">
                                                Meat &amp; Seafood
                                            </button>
                                            <button type="button" role="menuitemradio" aria-checked="false" data-menu-dropdown-option className="block w-full cursor-pointer border-0 bg-transparent px-4 py-2 text-start text-sm font-medium leading-5 text-inherit transition-colors hover:bg-gray-50 hover:text-primary data-[active=true]:bg-brand-200 data-[active=true]:text-primary" data-active="false">
                                                Dairy &amp; Eggs
                                            </button>
                                            <button type="button" role="menuitemradio" aria-checked="false" data-menu-dropdown-option className="block w-full cursor-pointer border-0 bg-transparent px-4 py-2 text-start text-sm font-medium leading-5 text-inherit transition-colors hover:bg-gray-50 hover:text-primary data-[active=true]:bg-brand-200 data-[active=true]:text-primary" data-active="false">
                                                Promotions
                                            </button>
                                        </div>
                                    </div>
                                    <label htmlFor="header-search-desktop" className="flex h-10.5 min-w-0 flex-1 items-center justify-between gap-2 ps-3 pe-2 xl:gap-3 xl:ps-4">
                                        <span className="sr-only">Search products</span>
                                        <input type="search" id="header-search-desktop" name="q" autoComplete="off" placeholder="Try &quot;things for Nigerian meat pie&quot;" className="min-w-0 flex-1 bg-transparent text-sm text-gray-600 outline-none placeholder:text-gray-400 xl:text-[15px]" />
                                        <span className="flex size-7.5 shrink-0 items-center justify-center rounded-full bg-search-pill text-white" aria-hidden="true">
                                            <i className="fa-sharp fa-regular fa-magnifying-glass text-primary text-sm" aria-hidden="true" />
                                        </span>
                                    </label>
                                </form> */}
                            </div>
                            <div className="flex shrink-0 items-center gap-3 xl:gap-5">
                                <span className="hidden h-7 w-px shrink-0 bg-gray-200 xl:block" />
                                <div className="flex min-w-0 shrink items-center gap-2 overflow-x-clip xl:gap-4">
                                    {/* ===== DROPDOWN: DELIVERY LOCATION ===== */}
                                    <div className="group/dd relative shrink-0" data-dropdown data-dropdown-portal="true" data-dropdown-align="right" data-saved="false" data-open="false">
                                        <Link to='https://share.google/EdSJgpsEauhI7ROG7' target="_blank">
                                            <button type="button" className="flex min-w-0 items-center gap-2 transition-transform duration-200 ease-out active:scale-[0.98]" data-dropdown-trigger aria-haspopup="dialog" aria-expanded="false" aria-label="Change delivery location">
                                                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600 transition-[background-color,color,transform] duration-200 ease-out group-data-[open=true]/dd:bg-brand-200 group-data-[open=true]/dd:text-primary group-data-[open=true]/dd:scale-[1.04] group-hover/dd:bg-brand-200 group-hover/dd:text-primary sm:size-9" data-delivery-dropdown-trigger-icon>
                                                    <i className="fa-regular fa-location-dot text-sm" aria-hidden="true" />
                                                </span>
                                                <span className="hidden min-w-0 max-w-24 truncate text-sm font-medium text-gray-600 transition-colors duration-200 ease-out group-data-[open=true]/dd:text-primary group-hover/dd:text-primary xl:block 2xl:max-w-40" data-delivery-dropdown-trigger-label data-delivery-location-value data-saved="false" title="Select location delivery location">Select Location Delivery </span>
                                            </button>
                                        </Link>
                                        <div className="group/location m-0 w-[calc(100vw-2rem)] max-w-[calc(100vw-2rem)] md:w-[min(calc(100vw-2rem),30.5rem)] md:max-w-122 rounded-2xl border border-gray-200 bg-white p-4 pbe-6 shadow-xl" data-delivery-location data-delivery-dropdown-panel data-searching="false" data-dropdown-menu popover="manual" role="dialog" aria-label="Select delivery location">
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex min-w-0 flex-1 items-center gap-1.5">
                                                    <i className="fa-regular fa-location-dot shrink-0 text-base text-gray-600" aria-hidden="true" />
                                                    <h3 className="truncate text-base font-bold leading-snug text-gray-600">
                                                        Select Delivery Location
                                                    </h3>
                                                </div>
                                                <button type="button" className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-200 text-gray-600 transition-colors hover:bg-brand-300" data-dropdown-close aria-label="Close delivery location">
                                                    <i className="fa-solid fa-xmark text-sm" aria-hidden="true" />
                                                </button>
                                            </div>
                                            <input type="search" className="mbs-4 h-12 w-full rounded-full border-2 border-gray-200 bg-white px-4 py-2 text-sm text-gray-600 outline-none transition-colors placeholder:text-gray-400 focus:border-primary" placeholder="Search by area, street name, pin code" aria-label="Search delivery location" autoComplete="off" data-delivery-location-search />
                                            <button type="button" className="mbs-4 flex w-full items-center gap-3 text-start group-data-[searching=true]/location:hidden" data-delivery-location-current>
                                                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-200 text-primary"><i className="fa-solid fa-location-crosshairs text-sm" aria-hidden="true" />
                                                </span>
                                                <span className="text-sm font-semibold text-gray-600" data-delivery-location-current-label>Use my current location</span>
                                            </button>
                                            <div className="mbs-4 hidden group-data-[searching=true]/location:block">
                                                <p className="text-sm font-bold text-gray-600" data-delivery-location-results-label>
                                                    Showing results
                                                </p>
                                                <ul className="mbs-3 space-y-2.5 empty:hidden" role="listbox" aria-label="Location suggestions" data-delivery-location-results />
                                                <p className="mbs-3 hidden text-sm text-gray-400 data-[visible=true]:block" data-delivery-location-empty data-visible="false">
                                                    No locations found. Try a different search.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    {/* ===== DROPDOWN: DELIVERY SCHEDULE ===== */}
                                    <div className="group/dd relative shrink-0" data-dropdown data-dropdown-portal="true" data-dropdown-align="right" data-scheduled="true" data-open="false">
                                        <button type="button" className="flex min-w-0 items-center gap-2 transition-transform duration-200 ease-out active:scale-[0.98]" data-dropdown-trigger aria-haspopup="dialog" aria-expanded="false" aria-label="Change delivery time">
                                            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600 transition-[background-color,color,transform] duration-200 ease-out group-data-[open=true]/dd:bg-brand-200 group-data-[open=true]/dd:text-primary group-data-[open=true]/dd:scale-[1.04] group-hover/dd:bg-brand-200 group-hover/dd:text-primary sm:size-9" data-delivery-dropdown-trigger-icon>
                                                <i className="fa-sharp fa-regular fa-clock text-sm" aria-hidden="true" />
                                            </span>
                                            <span className="hidden min-w-0 max-w-45 truncate text-sm font-medium text-gray-600 transition-colors duration-200 ease-out group-data-[open=true]/dd:text-primary group-hover/dd:text-primary xl:block" data-delivery-dropdown-trigger-label data-delivery-schedule-value title="Mon → Sat | 10:00 PM – 6:00 PM">Mon → Sat | 10:00 PM – 6:00 PM</span>
                                        </button>
                                        <div className="group/schedule m-0 w-[calc(100vw-2rem)] max-w-[calc(100vw-2rem)] md:w-[min(calc(100vw-2rem),21rem)] md:max-w-84 rounded-lg bg-white p-3 shadow-[0_4px_30px_10px_rgba(0,0,0,0.05)]" data-delivery-schedule data-delivery-dropdown-panel data-dropdown-menu popover="manual" role="dialog" aria-label="Select delivery date and time">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="flex min-w-0 flex-1 items-center gap-1.5">
                                                    <i className="fa-sharp fa-regular fa-clock shrink-0 text-base text-gray-600" aria-hidden="true" />
                                                    <h3 className="truncate text-sm font-semibold leading-[1.46] text-gray-600 sm:text-base">
                                                        Select a date and time
                                                    </h3>
                                                </div>
                                                <button type="button" className="-me-1.5 -mbs-1.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#F1F1F1] text-[#828282] transition-colors hover:bg-brand-300" data-dropdown-close aria-label="Close delivery schedule">
                                                    <i className="fa-solid fa-xmark text-sm" aria-hidden="true" />
                                                </button>
                                            </div>
                                            <div className="py-4 border-be border-be-[#EEEEEE] mbe-4 flex items-center justify-between gap-1">
                                                <button type="button" className="inline-flex size-7.5 shrink-0 items-center justify-center rounded-full border border-[#F3F3F3] bg-[#F5F5F5] text-[#999999] transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40" data-delivery-schedule-prev aria-label="Show earlier dates" disabled>
                                                    <i className="fa-sharp fa-regular fa-chevron-left text-sm" aria-hidden="true" />
                                                </button>
                                                <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto hide-scrollbar scroll-smooth" data-delivery-schedule-dates role="listbox" aria-label="Delivery dates"><button type="button" data-delivery-schedule-date data-day-label="Tue" data-date-index={0} data-date-key="2026-10-06" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="true" data-active="true"><span className="text-xs font-medium leading-[1.33]">Current</span><span className="text-xl font-medium leading-none">06</span></button><button type="button" data-delivery-schedule-date data-day-label="Wed" data-date-index={1} data-date-key="2026-10-07" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Wed</span><span className="text-xl font-medium leading-none">07</span></button><button type="button" data-delivery-schedule-date data-day-label="Thu" data-date-index={2} data-date-key="2026-10-08" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Thu</span><span className="text-xl font-medium leading-none">08</span></button><button type="button" data-delivery-schedule-date data-day-label="Fri" data-date-index={3} data-date-key="2026-10-09" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Fri</span><span className="text-xl font-medium leading-none">09</span></button><button type="button" data-delivery-schedule-date data-day-label="Sat" data-date-label={10} data-date-index={4} data-date-key="2026-10-10" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Sat</span><span className="text-xl font-medium leading-none">10</span></button><button type="button" data-delivery-schedule-date data-day-label="Sun" data-date-label={11} data-date-index={5} data-date-key="2026-10-11" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Sun</span><span className="text-xl font-medium leading-none">11</span></button><button type="button" data-delivery-schedule-date data-day-label="Mon" data-date-label={12} data-date-index={6} data-date-key="2026-10-12" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Mon</span><span className="text-xl font-medium leading-none">12</span></button><button type="button" data-delivery-schedule-date data-day-label="Tue" data-date-label={13} data-date-index={7} data-date-key="2026-10-13" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Tue</span><span className="text-xl font-medium leading-none">13</span></button><button type="button" data-delivery-schedule-date data-day-label="Wed" data-date-label={14} data-date-index={8} data-date-key="2026-10-14" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Wed</span><span className="text-xl font-medium leading-none">14</span></button><button type="button" data-delivery-schedule-date data-day-label="Thu" data-date-label={15} data-date-index={9} data-date-key="2026-10-15" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Thu</span><span className="text-xl font-medium leading-none">15</span></button><button type="button" data-delivery-schedule-date data-day-label="Fri" data-date-label={16} data-date-index={10} data-date-key="2026-10-16" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Fri</span><span className="text-xl font-medium leading-none">16</span></button><button type="button" data-delivery-schedule-date data-day-label="Sat" data-date-label={17} data-date-index={11} data-date-key="2026-10-17" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Sat</span><span className="text-xl font-medium leading-none">17</span></button><button type="button" data-delivery-schedule-date data-day-label="Sun" data-date-label={18} data-date-index={12} data-date-key="2026-10-18" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Sun</span><span className="text-xl font-medium leading-none">18</span></button><button type="button" data-delivery-schedule-date data-day-label="Mon" data-date-label={19} data-date-index={13} data-date-key="2026-10-19" className="flex min-w-[58px] shrink-0 flex-col gap-1.5 items-center justify-center rounded-xl bg-gray-100 text-gray-600 px-2 py-2.5 text-center transition-colors hover:bg-brand-100 data-[active=true]:bg-primary data-[active=true]:text-white" role="option" aria-selected="false"><span className="text-xs font-medium leading-[1.33]">Mon</span><span className="text-xl font-medium leading-none">19</span></button></div>
                                                <button type="button" className="inline-flex size-7.5 shrink-0 items-center justify-center rounded-full border border-[#F3F3F3] bg-[#F5F5F5] text-[#999999] transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40" data-delivery-schedule-next aria-label="Show later dates" disabled>
                                                    <i className="fa-sharp fa-regular fa-chevron-right text-sm" aria-hidden="true" />
                                                </button>
                                            </div>
                                            <div className="flex max-h-50 flex-col overflow-y-auto hide-scrollbar" data-delivery-schedule-times role="listbox" aria-label="Delivery times"><button type="button" data-delivery-schedule-time data-time-label="Standard" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">Standard</button><button type="button" data-delivery-schedule-time data-time-label="12:15 PM - 12:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">12:15 PM - 12:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="12:30 PM - 12:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">12:30 PM - 12:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="12:45 PM - 1:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">12:45 PM - 1:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="1:00 PM - 1:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">1:00 PM - 1:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="1:15 PM - 1:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">1:15 PM - 1:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="1:30 PM - 1:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">1:30 PM - 1:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="1:45 PM - 2:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">1:45 PM - 2:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="2:00 PM - 2:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">2:00 PM - 2:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="2:15 PM - 2:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">2:15 PM - 2:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="2:30 PM - 2:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">2:30 PM - 2:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="2:45 PM - 3:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">2:45 PM - 3:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="3:00 PM - 3:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">3:00 PM - 3:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="3:15 PM - 3:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">3:15 PM - 3:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="3:30 PM - 3:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">3:30 PM - 3:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="3:45 PM - 4:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="true" data-active="true">3:45 PM - 4:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="4:00 PM - 4:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">4:00 PM - 4:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="4:15 PM - 4:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">4:15 PM - 4:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="4:30 PM - 4:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">4:30 PM - 4:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="4:45 PM - 5:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">4:45 PM - 5:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="5:00 PM - 5:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">5:00 PM - 5:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="5:15 PM - 5:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">5:15 PM - 5:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="5:30 PM - 5:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">5:30 PM - 5:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="5:45 PM - 6:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">5:45 PM - 6:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="6:00 PM - 6:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">6:00 PM - 6:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="6:15 PM - 6:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">6:15 PM - 6:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="6:30 PM - 6:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">6:30 PM - 6:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="6:45 PM - 7:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">6:45 PM - 7:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="7:00 PM - 7:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">7:00 PM - 7:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="7:15 PM - 7:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">7:15 PM - 7:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="7:30 PM - 7:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">7:30 PM - 7:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="7:45 PM - 8:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">7:45 PM - 8:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="8:00 PM - 8:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">8:00 PM - 8:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="8:15 PM - 8:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">8:15 PM - 8:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="8:30 PM - 8:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">8:30 PM - 8:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="8:45 PM - 9:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">8:45 PM - 9:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="9:00 PM - 9:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">9:00 PM - 9:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="9:15 PM - 9:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">9:15 PM - 9:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="9:30 PM - 9:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">9:30 PM - 9:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="9:45 PM - 10:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">9:45 PM - 10:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="10:00 PM - 10:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">10:00 PM - 10:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="10:15 PM - 10:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">10:15 PM - 10:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="10:30 PM - 10:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">10:30 PM - 10:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="10:45 PM - 11:00 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">10:45 PM - 11:00 PM</button><button type="button" data-delivery-schedule-time data-time-label="11:00 PM - 11:15 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">11:00 PM - 11:15 PM</button><button type="button" data-delivery-schedule-time data-time-label="11:15 PM - 11:30 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">11:15 PM - 11:30 PM</button><button type="button" data-delivery-schedule-time data-time-label="11:30 PM - 11:45 PM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">11:30 PM - 11:45 PM</button><button type="button" data-delivery-schedule-time data-time-label="11:45 PM - 12:00 AM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">11:45 PM - 12:00 AM</button><button type="button" data-delivery-schedule-time data-time-label="12:00 AM - 12:15 AM" className="rounded-lg py-2.5 text-center text-sm font-medium text-gray-600 transition-colors hover:text-primary data-[active=true]:bg-[#FEE1EE]" role="option" aria-selected="false">12:00 AM - 12:15 AM</button></div>
                                            <button type="button" className="inline-flex items-center justify-center gap-1 rounded-full transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-10 px-4 text-sm bg-primary text-white shadow-card hover:bg-brand-500 mbs-3 w-full font-semibold" data-delivery-schedule-confirm>
                                                Select time &amp; date
                                            </button>
                                        </div>
                                    </div>
                                    {/* <button type="button" data-dialog-open="login-modal" className="group/button flex shrink-0 items-center gap-2" aria-label="Log in or register">
                                        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600 transition-colors group-hover/button:bg-brand-200 group-hover/button:text-primary">
                                            <i className="fa-sharp fa-regular fa-user text-sm" aria-hidden="true" />
                                        </span>
                                        <span className="hidden whitespace-nowrap text-sm font-medium text-gray-600 transition-colors 2xl:inline group-hover/button:text-primary">Log In/Register</span>
                                    </button>
                                    <button type="button" data-dialog-open="mini-cart-drawer" className="flex shrink-0 items-center gap-2" aria-label="Open cart">
                                        <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-gray-200 text-gray-600">
                                            <i className="fa-sharp fa-regular fa-cart-shopping text-sm" aria-hidden="true" />
                                        </span>
                                        <span className="hidden whitespace-nowrap text-sm font-medium text-gray-600 2xl:inline">Total $0</span>
                                    </button> */}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="relative hidden min-w-0 lg:block india" data-megamenu-host>
                        <div className="container-header flex h-14.5 items-center justify-between text-sm font-semibold text-black">
                            {/* ===== HEADER MAIN NAV ===== */}
                            {/* Props: variant (default | compact), class (optional nav classes) */}
                            <nav aria-label="Main navigation" className>
                                <ul className="flex items-center gap-1 xl:gap-2">

                                    <li className="relative">
                                        <a to="../pages/blog.html" data-nav-link className="relative inline-flex items-center gap-1.5 rounded-lg font-semibold text-black transition-[color,background-color] duration-200 ease-linear hover:bg-black/5 hover:text-primary px-3 py-2">
                                            Home
                                        </a>
                                    </li>
                                    <li className="relative">
                                        <a to="../pages/about.html" data-nav-link className="relative inline-flex items-center gap-1.5 rounded-lg font-semibold text-black transition-[color,background-color] duration-200 ease-linear hover:bg-black/5 hover:text-primary px-3 py-2">
                                            About Us
                                        </a>
                                    </li>
                                    <li className="relative">
                                        <a to="../pages/contact.html" data-nav-link className="relative inline-flex items-center gap-1.5 rounded-lg font-semibold text-black transition-[color,background-color] duration-200 ease-linear hover:bg-black/5 hover:text-primary px-3 py-2">
                                            Products
                                        </a>
                                    </li>
                                    <li className="relative">
                                        <a to="../pages/promotions.html" data-nav-link className="relative inline-flex items-center gap-1.5 rounded-lg font-semibold text-black transition-[color,background-color] duration-200 ease-linear hover:bg-black/5 hover:text-primary px-3 py-2">
                                            Gallery
                                        </a>
                                    </li>
                                    <li className="relative">
                                        <a to="../pages/promotions.html" data-nav-link className="relative inline-flex items-center gap-1.5 rounded-lg font-semibold text-black transition-[color,background-color] duration-200 ease-linear hover:bg-black/5 hover:text-primary px-3 py-2">
                                            Videos
                                        </a>
                                    </li>
                                    <li className="relative">
                                        <a to="../pages/promotions.html" data-nav-link className="relative inline-flex items-center gap-1.5 rounded-lg font-semibold text-black transition-[color,background-color] duration-200 ease-linear hover:bg-black/5 hover:text-primary px-3 py-2">
                                            Contact Us
                                        </a>
                                    </li>
                                    {/* ===== MAIN NAV: MORE DROPDOWN ===== */}

                                </ul>
                            </nav>
                            <div className="flex items-center gap-4 text-xs font-semibold">
                                <span className="inline-flex items-center gap-1">
                                    <i className="fa-sharp fa-regular fa-phone text-base" aria-hidden="true" />
                                    <span className="text-sm font-semibold">Contact 24/7</span>
                                </span>
                                <a to="tel:+91-8871979599, +91-8871059599" className="rounded-full bg-phone-pill px-4 py-1 text-sm leading-[1.42] transition-colors hover:bg-brand-200 hover:text-primary">+91-8871979599, +91-8871059599</a>
                                <span className="h-6 w-px bg-header-divider" />

                            </div>
                        </div>
                        <div id="demo-megamenu-panel" data-megamenu-panel="demo" role="region" aria-label="Homepage demos" aria-hidden="true" data-open="false" className="absolute inset-x-0 inset-bs-full z-40 grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out data-[open=true]:grid-rows-[1fr]" inert>
                            <div className="min-h-0 overflow-hidden">
                                <div className="max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-y-contain hide-scrollbar bg-white shadow-[0_4px_30px_10px_rgba(0,0,0,0.05)] xl:max-h-none xl:overflow-visible group-data-[sticky=true]/sticky-header:rounded-b-xl md:group-data-[sticky=true]/sticky-header:rounded-b-2xl">
                                    <div className="container-header relative py-6 xl:py-8 2xl:py-10">
                                        <div className="pointer-events-none absolute -inset-be-16 xl:-inset-be-24 2xl:-inset-be-27 inset-s-1/2 -translate-x-1/2 select-none text-center font-heading text-[140px] xl:text-[220px] 2xl:text-[280px] font-bold capitalize leading-none bg-[linear-gradient(180deg,rgba(255,4,120,0.15)_6.25%,rgba(255,255,255,0)_87.5%)] bg-clip-text text-transparent [-webkit-text-fill-color:transparent]" aria-hidden="true">
                                            10+
                                        </div>
                                        <div className="relative flex gap-4 overflow-x-auto pbe-2 hide-scrollbar snap-x snap-mandatory lg:snap-proximity xl:grid xl:grid-cols-4 xl:gap-x-5 xl:gap-y-6 xl:overflow-visible xl:pbe-0 xl:snap-none 2xl:grid-cols-5 2xl:gap-x-6.5">
                                            <a to="../demos/demo-1.html" className="group/card block w-[min(42vw,11rem)] shrink-0 snap-start text-center rounded-[5px] px-1.25 pbs-1.5 pbe-2 border-2 border-white bg-white/22 shadow-[0_4.666px_17.498px_2.916px_rgba(0,0,0,0.05)] backdrop-blur-[9.09883975982666px] xl:w-auto xl:shrink">
                                                <div className="flex items-center justify-center gap-1 py-2">
                                                    <span className="size-1.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#FFBD2E]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#28CA41]" aria-hidden="true" />
                                                </div>
                                                <img src="../assets/images/demo/demo-1.png" alt className="mx-auto aspect-233/242 w-full max-h-37.5 object-cover rounded transition-transform duration-300 group-hover/card:scale-[1.02] xl:max-h-50 2xl:h-60.5 2xl:max-h-none 2xl:w-58.25" loading="lazy" />
                                                <p className="mbs-2 text-sm font-semibold leading-[1.27] text-black group-hover/card:text-primary">
                                                    Grocery Demo 1
                                                </p>
                                            </a>
                                            <a to="../demos/demo-2.html" className="group/card block w-[min(42vw,11rem)] shrink-0 snap-start text-center rounded-[5px] px-1.25 pbs-1.5 pbe-2 border-2 border-white bg-white/22 shadow-[0_4.666px_17.498px_2.916px_rgba(0,0,0,0.05)] backdrop-blur-[9.09883975982666px] xl:w-auto xl:shrink">
                                                <div className="flex items-center justify-center gap-1 py-2">
                                                    <span className="size-1.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#FFBD2E]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#28CA41]" aria-hidden="true" />
                                                </div>
                                                <img src="../assets/images/demo/demo-2.png" alt className="mx-auto aspect-233/242 w-full max-h-37.5 object-cover rounded transition-transform duration-300 group-hover/card:scale-[1.02] xl:max-h-50 2xl:h-60.5 2xl:max-h-none 2xl:w-58.25" loading="lazy" />
                                                <p className="mbs-2 text-sm font-semibold leading-[1.27] text-black group-hover/card:text-primary">
                                                    Grocery Demo 2
                                                </p>
                                            </a>
                                            <a to="../demos/demo-3.html" className="group/card block w-[min(42vw,11rem)] shrink-0 snap-start text-center rounded-[5px] px-1.25 pbs-1.5 pbe-2 border-2 border-white bg-white/22 shadow-[0_4.666px_17.498px_2.916px_rgba(0,0,0,0.05)] backdrop-blur-[9.09883975982666px] xl:w-auto xl:shrink">
                                                <div className="flex items-center justify-center gap-1 py-2">
                                                    <span className="size-1.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#FFBD2E]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#28CA41]" aria-hidden="true" />
                                                </div>
                                                <img src="../assets/images/demo/demo-3.png" alt className="mx-auto aspect-233/242 w-full max-h-37.5 object-cover rounded transition-transform duration-300 group-hover/card:scale-[1.02] xl:max-h-50 2xl:h-60.5 2xl:max-h-none 2xl:w-58.25" loading="lazy" />
                                                <p className="mbs-2 text-sm font-semibold leading-[1.27] text-black group-hover/card:text-primary">
                                                    Grocery Demo 3
                                                </p>
                                            </a>
                                            <a to="../demos/demo-4.html" className="group/card block w-[min(42vw,11rem)] shrink-0 snap-start text-center rounded-[5px] px-1.25 pbs-1.5 pbe-2 border-2 border-white bg-white/22 shadow-[0_4.666px_17.498px_2.916px_rgba(0,0,0,0.05)] backdrop-blur-[9.09883975982666px] xl:w-auto xl:shrink">
                                                <div className="flex items-center justify-center gap-1 py-2">
                                                    <span className="size-1.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#FFBD2E]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#28CA41]" aria-hidden="true" />
                                                </div>
                                                <img src="../assets/images/demo/demo-4.png" alt className="mx-auto aspect-233/242 w-full max-h-37.5 object-cover rounded transition-transform duration-300 group-hover/card:scale-[1.02] xl:max-h-50 2xl:h-60.5 2xl:max-h-none 2xl:w-58.25" loading="lazy" />
                                                <p className="mbs-2 text-sm font-semibold leading-[1.27] text-black group-hover/card:text-primary">
                                                    Grocery Demo 4
                                                </p>
                                            </a>
                                            <a to="../demos/demo-5.html" className="group/card block w-[min(42vw,11rem)] shrink-0 snap-start text-center rounded-[5px] px-1.25 pbs-1.5 pbe-2 border-2 border-white bg-white/22 shadow-[0_4.666px_17.498px_2.916px_rgba(0,0,0,0.05)] backdrop-blur-[9.09883975982666px] xl:w-auto xl:shrink">
                                                <div className="flex items-center justify-center gap-1 py-2">
                                                    <span className="size-1.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#FFBD2E]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#28CA41]" aria-hidden="true" />
                                                </div>
                                                <img src="../assets/images/demo/demo-5.png" alt className="mx-auto aspect-233/242 w-full max-h-37.5 object-cover rounded transition-transform duration-300 group-hover/card:scale-[1.02] xl:max-h-50 2xl:h-60.5 2xl:max-h-none 2xl:w-58.25" loading="lazy" />
                                                <p className="mbs-2 text-sm font-semibold leading-[1.27] text-black group-hover/card:text-primary">
                                                    Grocery Demo 5
                                                </p>
                                            </a>
                                            <a to="../demos/demo-6.html" className="group/card block w-[min(42vw,11rem)] shrink-0 snap-start text-center rounded-[5px] px-1.25 pbs-1.5 pbe-2 border-2 border-white bg-white/22 shadow-[0_4.666px_17.498px_2.916px_rgba(0,0,0,0.05)] backdrop-blur-[9.09883975982666px] xl:w-auto xl:shrink">
                                                <div className="flex items-center justify-center gap-1 py-2">
                                                    <span className="size-1.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#FFBD2E]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#28CA41]" aria-hidden="true" />
                                                </div>
                                                <img src="../assets/images/demo/demo-6.png" alt className="mx-auto aspect-233/242 w-full max-h-37.5 object-cover rounded transition-transform duration-300 group-hover/card:scale-[1.02] xl:max-h-50 2xl:h-60.5 2xl:max-h-none 2xl:w-58.25" loading="lazy" />
                                                <p className="mbs-2 text-sm font-semibold leading-[1.27] text-black group-hover/card:text-primary">
                                                    Fruits Demo
                                                </p>
                                            </a>
                                            <a to="../demos/demo-7.html" className="group/card block w-[min(42vw,11rem)] shrink-0 snap-start text-center rounded-[5px] px-1.25 pbs-1.5 pbe-2 border-2 border-white bg-white/22 shadow-[0_4.666px_17.498px_2.916px_rgba(0,0,0,0.05)] backdrop-blur-[9.09883975982666px] xl:w-auto xl:shrink">
                                                <div className="flex items-center justify-center gap-1 py-2">
                                                    <span className="size-1.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#FFBD2E]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#28CA41]" aria-hidden="true" />
                                                </div>
                                                <img src="../assets/images/demo/demo-7.png" alt className="mx-auto aspect-233/242 w-full max-h-37.5 object-cover rounded transition-transform duration-300 group-hover/card:scale-[1.02] xl:max-h-50 2xl:h-60.5 2xl:max-h-none 2xl:w-58.25" loading="lazy" />
                                                <p className="mbs-2 text-sm font-semibold leading-[1.27] text-black group-hover/card:text-primary">
                                                    Vegetables Demo
                                                </p>
                                            </a>
                                            <a to="../demos/demo-8.html" className="group/card block w-[min(42vw,11rem)] shrink-0 snap-start text-center rounded-[5px] px-1.25 pbs-1.5 pbe-2 border-2 border-white bg-white/22 shadow-[0_4.666px_17.498px_2.916px_rgba(0,0,0,0.05)] backdrop-blur-[9.09883975982666px] xl:w-auto xl:shrink">
                                                <div className="flex items-center justify-center gap-1 py-2">
                                                    <span className="size-1.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#FFBD2E]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#28CA41]" aria-hidden="true" />
                                                </div>
                                                <img src="../assets/images/demo/demo-8.png" alt className="mx-auto aspect-233/242 w-full max-h-37.5 object-cover rounded transition-transform duration-300 group-hover/card:scale-[1.02] xl:max-h-50 2xl:h-60.5 2xl:max-h-none 2xl:w-58.25" loading="lazy" />
                                                <p className="mbs-2 text-sm font-semibold leading-[1.27] text-black group-hover/card:text-primary">
                                                    Dairy Products Demo
                                                </p>
                                            </a>
                                            <a to="../demos/demo-9.html" className="group/card block w-[min(42vw,11rem)] shrink-0 snap-start text-center rounded-[5px] px-1.25 pbs-1.5 pbe-2 border-2 border-white bg-white/22 shadow-[0_4.666px_17.498px_2.916px_rgba(0,0,0,0.05)] backdrop-blur-[9.09883975982666px] xl:w-auto xl:shrink">
                                                <div className="flex items-center justify-center gap-1 py-2">
                                                    <span className="size-1.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#FFBD2E]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#28CA41]" aria-hidden="true" />
                                                </div>
                                                <img src="../assets/images/demo/demo-9.png" alt className="mx-auto aspect-233/242 w-full max-h-37.5 object-cover rounded transition-transform duration-300 group-hover/card:scale-[1.02] xl:max-h-50 2xl:h-60.5 2xl:max-h-none 2xl:w-58.25" loading="lazy" />
                                                <p className="mbs-2 text-sm font-semibold leading-[1.27] text-black group-hover/card:text-primary">
                                                    Meat Items Demo
                                                </p>
                                            </a>
                                            <a to="../demos/demo-10.html" className="group/card block w-[min(42vw,11rem)] shrink-0 snap-start text-center rounded-[5px] px-1.25 pbs-1.5 pbe-2 border-2 border-white bg-white/22 shadow-[0_4.666px_17.498px_2.916px_rgba(0,0,0,0.05)] backdrop-blur-[9.09883975982666px] xl:w-auto xl:shrink">
                                                <div className="flex items-center justify-center gap-1 py-2">
                                                    <span className="size-1.5 rounded-full bg-[#FF5F57]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#FFBD2E]" aria-hidden="true" />
                                                    <span className="size-1.5 rounded-full bg-[#28CA41]" aria-hidden="true" />
                                                </div>
                                                <img src="../assets/images/demo/demo-10.png" alt className="mx-auto aspect-233/242 w-full max-h-37.5 object-cover rounded transition-transform duration-300 group-hover/card:scale-[1.02] xl:max-h-50 2xl:h-60.5 2xl:max-h-none 2xl:w-58.25" loading="lazy" />
                                                <p className="mbs-2 text-sm font-semibold leading-[1.27] text-black group-hover/card:text-primary">
                                                    Fish &amp; Seafood Demo
                                                </p>
                                            </a>
                                        </div>
                                        <div className="flex justify-center mbs-5 xl:mbs-7.5">
                                            <a to="../demos/demo-1.html" className="inline-flex gap-2 items-center">
                                                <span className="inline-flex items-center justify-center gap-2 rounded-full font-semibold px-6 py-2 bg-primary text-white shadow-card hover:bg-brand-500 transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-10.5 uppercase! font-ibm text-[15px] leading-none">View All Demos</span>
                                                <span className="bg-primary size-10.5 rounded-full inline-flex justify-center items-center">
                                                    <i className="fa-sharp fa-regular fa-arrow-up-right-from-square text-[15px] text-white" aria-hidden="true" />
                                                </span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div id="shop-megamenu-panel" data-megamenu-panel="shop" role="region" aria-label="Shop pages and product layouts" aria-hidden="true" data-open="false" className="absolute inset-x-0 inset-bs-full z-40 grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out data-[open=true]:grid-rows-[1fr]" inert>
                            <div className="min-h-0 overflow-hidden">
                                <div className="pbe-6.25 max-h-[calc(100dvh-9rem)] overflow-y-auto overscroll-y-contain hide-scrollbar xl:max-h-none xl:overflow-visible">
                                    <div data-shop-megamenu-inner className="container-header flex min-w-0 max-w-none flex-col rounded-b-lg bg-white shadow-[0_4px_30px_10px_rgba(0,0,0,0.05)] xl:max-w-265 xl:flex-row 2xl:max-w-313 3xl:max-w-332.5 group-data-[sticky=true]/sticky-header:rounded-b-xl md:group-data-[sticky=true]/sticky-header:rounded-b-2xl" style={{ marginInline: '111px 0px' }}>
                                        <div className="flex w-full shrink-0 flex-row gap-2 overflow-x-auto border-be border-gray-100 bg-[#F9F9F9] p-3 hide-scrollbar xl:w-75 xl:flex-col xl:gap-2 xl:overflow-visible xl:border-be-0 xl:rounded-es-lg xl:p-6 2xl:w-90" data-switcher data-switcher-target="shop-megamenu-panels" data-switcher-target-attr="shopTab">
                                            <button type="button" data-switcher-option="single" data-active="true" className="group/tab shrink-0 bg-[#F2F2F2] border-2 border-[#F2F2F2] ps-3 pe-3 py-2 rounded-full flex items-center gap-2 transition-colors data-[active=true]:bg-transparent data-[active=true]:border-[rgba(212,4,100,0.20)] data-[active=true]:text-primary" aria-pressed="true">
                                                <i className="fa-sharp fa-light fa-carrot text-base" />
                                                <span className="text-sm leading-normal xl:text-base">Single Product</span>
                                                <i className="fa-solid fa-chevron-right opacity-0 text-sm ms-auto transition-opacity group-data-[active=true]/tab:opacity-100" aria-hidden="true" />
                                            </button>
                                            <button type="button" data-switcher-option="shop" className="group/tab shrink-0 bg-[#F2F2F2] border-2 border-[#F2F2F2] ps-3 pe-3 py-2 rounded-full flex items-center gap-2 transition-colors data-[active=true]:bg-transparent data-[active=true]:border-[rgba(212,4,100,0.20)] data-[active=true]:text-primary" aria-pressed="false">
                                                <i className="fa-sharp fa-regular fa-house text-base" />
                                                <span className="text-sm leading-normal xl:text-base">Shop Pages</span>
                                                <i className="fa-solid fa-chevron-right opacity-0 text-sm ms-auto transition-opacity group-data-[active=true]/tab:opacity-100" aria-hidden="true" />
                                            </button>
                                            <button type="button" data-switcher-option="features" className="group/tab shrink-0 bg-[#F2F2F2] border-2 border-[#F2F2F2] ps-3 pe-3 py-2 rounded-full flex items-center gap-2 transition-colors data-[active=true]:bg-transparent data-[active=true]:border-[rgba(212,4,100,0.20)] data-[active=true]:text-primary" aria-pressed="false">
                                                <i className="fa-sharp fa-regular fa-shirt text-base" />
                                                <span className="text-sm leading-normal xl:text-base">Advance Features</span>
                                                <i className="fa-solid fa-chevron-right opacity-0 text-sm ms-auto transition-opacity group-data-[active=true]/tab:opacity-100" aria-hidden="true" />
                                            </button>
                                            <button type="button" data-switcher-option="collections" className="group/tab shrink-0 bg-[#F2F2F2] border-2 border-[#F2F2F2] ps-3 pe-3 py-2 rounded-full flex items-center gap-2 transition-colors data-[active=true]:bg-transparent data-[active=true]:border-[rgba(212,4,100,0.20)] data-[active=true]:text-primary" aria-pressed="false">
                                                <i className="fa-sharp fa-regular fa-basket-shopping text-base" />
                                                <span className="text-sm leading-normal xl:text-base">Collection List Pages</span>
                                                <i className="fa-solid fa-chevron-right opacity-0 text-sm ms-auto transition-opacity group-data-[active=true]/tab:opacity-100" aria-hidden="true" />
                                            </button>
                                            <div className="mbs-auto hidden items-center gap-4 rounded-md border border-[rgba(255,76,26,0.20)] bg-[rgba(255,76,26,0.05)] px-4 py-3 text-[10px] xl:flex">
                                                <img src="../assets/images/brands/ellite-badge.png" alt="ellite author" width={56} height={56} className="size-14 object-cover" />
                                                <div className="flex flex-col gap-3">
                                                    <p className="font-ibm text-[15px] leading-[1.46] font-semibold">
                                                        Featured &amp; Elite Author
                                                    </p>
                                                    <div className="flex items-center gap-0.5">
                                                        on
                                                        <img src="../assets/images/brands/envato.png" alt="envato" width={110} height={15} className="w-27.5 h-3.75 object-cover" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        {/* Tab panels + promo */}
                                        <div id="shop-megamenu-panels" data-shop-tab="single" className="group/panels flex min-h-0 min-w-0 flex-1 flex-col gap-4 p-4 text-base leading-normal lg:flex-row lg:gap-4 xl:gap-6 xl:p-6">
                                            <div className="flex-1">
                                                <div className="hidden min-w-0 flex-1 gap-4 group-data-[shop-tab=single]/panels:grid group-data-[shop-tab=single]/panels:grid-cols-2 xl:gap-8" data-shop-tab-panel="single">
                                                    <div>
                                                        <p className="text-sm font-medium leading-[1.42] text-copy-muted px-4 pbe-3 pbs-1">
                                                            Single Product
                                                        </p>
                                                        <hr className="w-full h-0.5 border-none bg-[#F3F3F3]" />
                                                        <ul className="space-y-1 px-4 py-2">
                                                            <li>
                                                                <a to="../products/product-single.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Product Single</a>
                                                            </li>
                                                            <li>
                                                                <a to="../products/product-gallery.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Product Gallery</a>
                                                            </li>
                                                            <li>
                                                                <a to="../products/product-grid.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Product Grid</a>
                                                            </li>
                                                            <li>
                                                                <a to="../products/product-package.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Product Package</a>
                                                            </li>
                                                            <li>
                                                                <a to="../products/product-stock-out.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Product Stock Out</a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium leading-[1.42] text-copy-muted px-4 pbe-3 pbs-1 xl:whitespace-nowrap">
                                                            Variants &amp; Sidebar Layouts
                                                        </p>
                                                        <hr className="w-full h-0.5 border-none bg-[#F3F3F3]" />
                                                        <ul className="space-y-1 px-4 py-2">
                                                            <li>
                                                                <a to="../products/product-bulk.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Product Bulk Purchase</a>
                                                            </li>
                                                            <li>
                                                                <a to="../products/product-sticky-thumb.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Product Sticky Thumb</a>
                                                            </li>
                                                            <li>
                                                                <a to="../products/product-full-screen.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Product Full Screen</a>
                                                            </li>
                                                            <li>
                                                                <a to="../products/product-sidebar-grid.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Product With Sidebar</a>
                                                            </li>
                                                            <li>
                                                                <a to="../products/product-sidebar-grid-2.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Product Sidebar Overlay</a>
                                                            </li>
                                                            <li>
                                                                <a to="../products/product-sidebar-grid-under-details.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Product Details Below</a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                                <div className="hidden min-w-0 flex-1 gap-4 group-data-[shop-tab=shop]/panels:grid group-data-[shop-tab=shop]/panels:grid-cols-2 xl:gap-8" data-shop-tab-panel="shop">
                                                    <div>
                                                        <p className="text-sm font-medium leading-[1.42] text-copy-muted px-4 pbe-3 pbs-1">
                                                            Shop, Promotions &amp; Lists
                                                        </p>
                                                        <hr className="w-full h-0.5 border-none bg-[#F3F3F3]" />
                                                        <ul className="space-y-1 px-4 py-2">
                                                            <li>
                                                                <a to="../pages/shop-filter-1.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Shop With Filter 1</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/shop-filter-2.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Shop With Filter 2</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/shop-filter-3.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Shop With Filter 3</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/promotions.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Promotions</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/promotions-single.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Promotion Single</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/cart.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Cart</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/wishlist.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Wishlist</a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium leading-[1.42] text-copy-muted px-4 pbe-3 pbs-1">
                                                            Checkout &amp; Order Flow
                                                        </p>
                                                        <hr className="w-full h-0.5 border-none bg-[#F3F3F3]" />
                                                        <ul className="space-y-1 px-4 py-2">
                                                            <li>
                                                                <a to="../pages/checkout.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Checkout</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/checkout-delivery-info.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Checkout Delivery Info</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/checkout-shipping.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Checkout Shipping</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/checkout-payment.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Checkout Payment</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/checkout-thankyou.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Checkout Thank You</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/order-track-1.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Order Track 1</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/order-track-2.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Order Track 2</a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                                <div className="hidden min-w-0 flex-1 gap-4 group-data-[shop-tab=features]/panels:grid group-data-[shop-tab=features]/panels:grid-cols-2 xl:gap-8" data-shop-tab-panel="features">
                                                    <div>
                                                        <p className="text-sm font-medium leading-[1.42] text-copy-muted px-4 pbe-3 pbs-1">
                                                            Account Access &amp; Orders
                                                        </p>
                                                        <hr className="w-full h-0.5 border-none bg-[#F3F3F3]" />
                                                        <ul className="space-y-1 px-4 py-2">
                                                            <li>
                                                                <a to="../pages/login.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Log In</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/register.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Register</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/account.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">My Account</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/orders.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Orders</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/payment-methods.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Payment Methods</a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium leading-[1.42] text-copy-muted px-4 pbe-3 pbs-1 xl:whitespace-nowrap">
                                                            Management &amp; Utilities
                                                        </p>
                                                        <hr className="w-full h-0.5 border-none bg-[#F3F3F3]" />
                                                        <ul className="space-y-1 px-4 py-2">
                                                            <li>
                                                                <a to="../pages/reviews.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">My Reviews</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/notifications.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Notifications</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/help-center.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Help Center</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/compare.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Compare</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/404.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">404 Page</a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                                <div className="hidden min-w-0 flex-1 gap-4 group-data-[shop-tab=collections]/panels:grid group-data-[shop-tab=collections]/panels:grid-cols-2 xl:gap-8" data-shop-tab-panel="collections">
                                                    <div>
                                                        <p className="text-sm font-medium leading-[1.42] text-copy-muted px-4 pbe-3 pbs-1">
                                                            Catalog &amp; Status Pages
                                                        </p>
                                                        <hr className="w-full h-0.5 border-none bg-[#F3F3F3]" />
                                                        <ul className="space-y-1 px-4 py-2">
                                                            <li>
                                                                <a to="../pages/all-categories.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">All Categories</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/all-brands.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">All Brands</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/maintenance.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Maintenance</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/404.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">404 Page</a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium leading-[1.42] text-copy-muted px-4 pbe-3 pbs-1">
                                                            Legal &amp; Content Pages
                                                        </p>
                                                        <hr className="w-full h-0.5 border-none bg-[#F3F3F3]" />
                                                        <ul className="space-y-1 px-4 py-2">
                                                            <li>
                                                                <a to="../pages/terms-policy.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Terms &amp; Policy</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/blog.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Blog</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/blog-single.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">Blog Single</a>
                                                            </li>
                                                            <li>
                                                                <a to="../pages/about.html" className="transition-colors hover:text-primary py-1 text-black text-base font-medium inline-block">About Us</a>
                                                            </li>
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex w-full shrink-0 flex-row items-stretch overflow-hidden rounded-2xl bg-[rgba(254,248,251,1)] bg-[url('/assets/images/patterns/pattern-2.png')] bg-cover bg-center bg-no-repeat lg:w-40 lg:flex-col xl:w-48 2xl:w-60 3xl:w-72">
                                                <div className="min-w-0 text-center px-3 pbs-4 pbe-2 2xl:px-4 2xl:pbs-5 2xl:pbe-3">
                                                    <h4 className="text-sm font-semibold leading-snug xl:text-base 2xl:text-lg 3xl:text-xl 3xl:leading-[1.4]">
                                                        100% Organic Fresh Vegetables
                                                    </h4>
                                                    <p className="text-gray-500 text-[11px] leading-snug xl:text-xs 2xl:text-sm 3xl:text-[15px] 3xl:leading-[1.33]">
                                                        Bring home quality groceries
                                                    </p>
                                                    <a to="#" className="inline-flex items-center justify-center gap-1 rounded-full font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-in-out h-10 px-4 text-sm bg-primary text-white shadow-card hover:bg-brand-500 mbs-2 mx-auto xl:mbs-3">
                                                        Start Shopping
                                                    </a>
                                                </div>
                                                <img src="../assets/images/banners/megamenu-banner.png" alt width={315} height={359} className="h-auto shrink-0 self-end object-cover object-center mbs-auto w-full" loading="lazy" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div data-sticky-spacer className="h-0" aria-hidden="true" style={{ height: 129 }} />
                {/* Category nav bar */}
                <nav className="relative z-20 block overflow-visible bg-primary" aria-label="Product categories" style={{ marginTop: "-66px" }}>
                    <div className="container-header relative flex min-h-10 xl:min-h-15 items-center overflow-visible text-white">
                        <div className="relative min-w-0 flex-1" data-category-nav-root>
                            <div className="min-w-0 overflow-x-auto scroll-smooth hide-scrollbar" data-category-nav-track>
                                <ul className="flex w-max min-w-full items-center justify-center gap-2 overflow-visible">
                                   
                                    <li className="group/cat relative shrink-0 py-1">
                                        <a to="../pages/shop-filter-1.html" className="inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold leading-[1.42] text-white transition-colors group-hover/cat:bg-white/25">
                                           <i className="fa-regular fa-id-card text-base" aria-hidden="true" />
                                            <span>GST : 23ABRCS0760N1ZV</span>
                                        </a>
                                    </li>
                                    <li className="group/cat relative shrink-0 py-1">
                                        <a to="../pages/shop-filter-1.html" className="inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm font-semibold leading-[1.42] text-white transition-colors group-hover/cat:bg-white/25">
                                            <i className="fa-solid fa-mobile-alt text-base" aria-hidden="true" />
                                            <a href="tel:+91-8871979599" className="">+91-8871979599</a>
                                        </a>
                                    </li>
                                  
                                </ul>
                            </div>
                        </div>
                    </div>
                </nav>
            </header>



        </>
    )
}
export default Hadear1