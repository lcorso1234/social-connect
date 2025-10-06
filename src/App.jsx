import React, { useState } from "react";

function App() {
  const [showSharePopup, setShowSharePopup] = useState(false);
  const [showMenuPopup, setShowMenuPopup] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 to-slate-900 flex flex-col items-center gap-10 p-5">
      <div className="w-full container-fluid">
        <div className="bg-[#dcff66]/95 backdrop-blur-md rounded-[40px] p-8 md:p-16 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] border border-white/10 panel-fluid flex flex-col">
          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 flex-1 mb-10">
            {/* Left Section */}
            <div className="flex flex-col justify-center">
              <h1 className="text-fluid-title font-black text-slate-800 leading-tight mb-5 tracking-tight">
                The suit of armor for the modern outcast.
              </h1>
              <p className="text-fluid-subtitle text-slate-800">
                A spontaneous t-shirt brand
              </p>
            </div>

            {/* Right Section */}
            <div className="flex flex-col justify-between pt-5">
              <div className="space-y-5">
                <p className="text-fluid-body text-slate-800 leading-relaxed">
                  For the weirdos, awkward one's, the one's who gotta "get a
                  job", the dreamers and risk-takers who keep the fire of the
                  world alive!!!
                </p>
                <p className="text-fluid-body text-slate-800 leading-relaxed">
                  I greet you humbly with my T-shirts, a business I made for my
                  siblings to get out of a tough time. If any negativity hits
                  these shirts, it will be sent back to sender.
                </p>
              </div>

              {/* Logo */}
              <div className="flex justify-end mt-8 mr-0 md:mr-20">
                <svg
                  width="143"
                  height="176"
                  viewBox="0 0 143 176"
                  className="logo-fluid-lg"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.12269 4.52171C1.44937 2.11031 2.65497 1.91201 5.09118 1.76102C5.09118 1.76102 54.282 0.126865 56.1639 1.76102C58.0459 3.39518 59.5708 5.50348 58.0619 8.14512C56.553 10.7867 55.2423 51.0719 58.0619 56.6298C60.8815 62.1877 47.8819 62.9276 46.329 56.6298C44.7761 50.332 49.3485 6.85101 46.329 8.14512C43.3095 9.43922 2.67557 8.14512 2.67557 8.14512C0.986994 6.94234 0.819602 6.11514 1.12269 4.52171Z"
                    fill="#353E43"
                  />
                  <path
                    d="M138.866 4.52171C138.551 2.51861 137.334 1.91201 134.897 1.76102C132.461 1.61004 85.7066 0.126865 83.8246 1.76102C81.9426 3.39518 80.4177 5.50348 81.9266 8.14512C83.4355 10.7867 84.7462 51.0719 81.9266 56.6298C79.107 62.1877 92.1067 62.9276 93.6595 56.6298C95.2124 50.332 90.64 6.85101 93.6595 8.14512C96.679 9.43922 135.624 9.34789 137.313 8.14512C139.002 6.94234 139.181 6.52481 138.866 4.52171Z"
                    fill="#353E43"
                  />
                  <path
                    d="M14.3222 76.731C16.5007 85.2438 14.3222 133.67 14.3222 134.792C14.3222 135.913 52.8615 165 60.9089 167.144C68.9563 169.287 98.6958 166.971 101.284 167.144C103.872 167.316 133.895 135.396 134.897 134.792C135.9 134.188 130.357 78.7153 132.601 76.731C134.844 74.7468 136.677 75.1782 138.866 76.731C141.055 78.2839 144.679 130.478 141.314 134.792C137.949 139.105 114.829 170.422 108.272 171.371C101.715 172.32 79.0183 178.047 60.9089 174.132C37.4406 169.058 13.0282 152.65 9.05967 141.09C5.09118 129.529 6.98915 76.731 6.98915 76.731C6.98915 76.731 12.1438 68.2183 14.3222 76.731Z"
                    fill="#353E43"
                  />
                  <path
                    d="M1.12269 4.52171C1.44937 2.11031 2.65497 1.91201 5.09118 1.76102C5.09118 1.76102 54.282 0.126865 56.1639 1.76102C58.0459 3.39518 59.5708 5.50348 58.0619 8.14512C56.553 10.7867 55.2423 51.0719 58.0619 56.6298C60.8815 62.1877 47.8819 62.9276 46.329 56.6298C44.7761 50.332 49.3485 6.85101 46.329 8.14512C43.3095 9.43922 2.67557 8.14512 2.67557 8.14512C0.986994 6.94234 0.819602 6.11514 1.12269 4.52171Z"
                    stroke="white"
                    strokeWidth="0.172543"
                  />
                  <path
                    d="M138.866 4.52171C138.551 2.51861 137.334 1.91201 134.897 1.76102C132.461 1.61004 85.7066 0.126865 83.8246 1.76102C81.9426 3.39518 80.4177 5.50348 81.9266 8.14512C83.4355 10.7867 84.7462 51.0719 81.9266 56.6298C79.107 62.1877 92.1067 62.9276 93.6595 56.6298C95.2124 50.332 90.64 6.85101 93.6595 8.14512C96.679 9.43922 135.624 9.34789 137.313 8.14512C139.002 6.94234 139.181 6.52481 138.866 4.52171Z"
                    stroke="white"
                    strokeWidth="0.172543"
                  />
                  <path
                    d="M14.3222 76.731C16.5007 85.2438 14.3222 133.67 14.3222 134.792C14.3222 135.913 52.8615 165 60.9089 167.144C68.9563 169.287 98.6958 166.971 101.284 167.144C103.872 167.316 133.895 135.396 134.897 134.792C135.9 134.188 130.357 78.7153 132.601 76.731C134.844 74.7468 136.677 75.1782 138.866 76.731C141.055 78.2839 144.679 130.478 141.314 134.792C137.949 139.105 114.829 170.422 108.272 171.371C101.715 172.32 79.0183 178.047 60.9089 174.132C37.4406 169.058 13.0282 152.65 9.05967 141.09C5.09118 129.529 6.98915 76.731 6.98915 76.731C6.98915 76.731 12.1438 68.2183 14.3222 76.731Z"
                    stroke="white"
                    strokeWidth="0.172543"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Glass Navigation */}
          <nav className="bg-slate-700/85 backdrop-blur-md rounded-3xl px-5 py-4 shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)] border border-white/5 mx-auto w-full md:w-fit">
            {/* Mobile Layout */}
            <div className="md:hidden">
              {/* Row with share, menu, announce */}
              <div className="flex items-center justify-between gap-3">
                {/* Share Button with Popup */}
                <div className="relative">
                  <button
                    onClick={() => setShowSharePopup(!showSharePopup)}
                    className="bg-slate-700/90 text-[#dcff66] rounded-xl p-3 min-w-[48px] flex items-center justify-center transition-all duration-300 hover:bg-slate-700 active:translate-y-0"
                    aria-label="Share"
                  >
                    {showSharePopup ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="icon-fluid"
                      >
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="icon-fluid"
                      >
                        <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
                      </svg>
                    )}
                  </button>

                  {/* Share Popup */}
                  {showSharePopup && (
                    <div className="absolute bottom-full mb-3 left-0 bg-slate-800/95 backdrop-blur-md rounded-2xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/10 min-w-[200px]">
                      <div className="grid grid-cols-3 gap-3">
                        {/* Phone Icon */}
                        <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-0.5">
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="icon-fluid text-[#dcff66]"
                          >
                            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                          </svg>
                        </button>

                        {/* Email Icon */}
                        <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-0.5">
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="icon-fluid text-[#dcff66]"
                          >
                            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                          </svg>
                        </button>

                        {/* Facebook Icon */}
                        <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-0.5">
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="icon-fluid text-[#dcff66]"
                          >
                            <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                          </svg>
                        </button>

                        {/* Twitter/X Icon */}
                        <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-0.5">
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="icon-fluid text-[#dcff66]"
                          >
                            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                          </svg>
                        </button>

                        {/* Instagram Icon */}
                        <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-0.5">
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="icon-fluid text-[#dcff66]"
                          >
                            <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                          </svg>
                        </button>

                        {/* LinkedIn Icon */}
                        <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-0.5">
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="icon-fluid text-[#dcff66]"
                          >
                            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bookmark/Menu Button with Popup */}
                <div className="relative flex-1 max-w-[200px]">
                  <button
                    onClick={() => setShowMenuPopup(!showMenuPopup)}
                    className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-8 py-3 text-[#dcff66] font-semibold text-fluid-small tracking-wider transition-all duration-300 hover:bg-white/20 active:translate-y-0 w-full"
                  >
                    {showMenuPopup ? "CLOSE" : "MENU"}
                  </button>

                  {/* Menu Popup */}
                  {showMenuPopup && (
                    <div className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 bg-slate-800/95 backdrop-blur-md rounded-2xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/10 min-w-[200px]">
                      <div className="flex flex-col gap-3">
                        <button className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-6 py-3 text-[#dcff66] font-semibold text-fluid-small tracking-wider transition-all duration-300 hover:bg-white/20 active:translate-y-0">
                          HOME
                        </button>
                        <button className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-6 py-3 text-[#dcff66] font-semibold text-fluid-small tracking-wider transition-all duration-300 hover:bg-white/20 active:translate-y-0">
                          ABOUT
                        </button>
                        <button className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-6 py-3 text-[#dcff66] font-semibold text-fluid-small tracking-wider transition-all duration-300 hover:bg-white/20 active:translate-y-0">
                          VIDEO
                        </button>
                        <button className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-6 py-3 text-[#dcff66] font-semibold text-fluid-small tracking-wider transition-all duration-300 hover:bg-white/20 active:translate-y-0">
                          PODCAST
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Announce Button */}
                <button
                  className="bg-slate-700/90 text-[#dcff66] rounded-xl p-3 min-w-[48px] flex items-center justify-center transition-all duration-300 hover:bg-slate-700 active:translate-y-0"
                  aria-label="Announce"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="icon-fluid"
                  >
                    <path d="M12 1.75l6.5 3.75v7c0 4.15-2.87 8.03-6.5 9.25-3.63-1.22-6.5-5.1-6.5-9.25v-7L12 1.75M12 5l-4.5 2.6v4.9c0 3.1 2.16 6 4.5 6.9 2.34-.9 4.5-3.8 4.5-6.9V7.6L12 5m3 4l-4 4-2-2-1.5 1.5L11 16l5.5-5.5L15 9z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden md:flex flex-wrap gap-3 md:gap-4 items-center justify-center">
              {/* Bookmark Button */}
              <button
                className="bg-white/90 text-slate-800 rounded-xl p-3 min-w-[48px] flex items-center justify-center transition-all duration-300 hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:translate-y-0"
                aria-label="Bookmark"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="icon-fluid"
                >
                  <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
                </svg>
              </button>

              {/* Navigation Buttons */}
              <button className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 text-[#dcff66] font-semibold text-fluid-xs tracking-wider transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:translate-y-0">
                HOME
              </button>
              <button className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 text-[#dcff66] font-semibold text-fluid-xs tracking-wider transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:translate-y-0">
                ABOUT
              </button>
              <button className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 text-[#dcff66] font-semibold text-fluid-xs tracking-wider transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:translate-y-0">
                VIDEO
              </button>
              <button className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 text-[#dcff66] font-semibold text-fluid-xs tracking-wider transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:translate-y-0">
                PODCAST
              </button>
              <button className="bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 text-[#dcff66] font-semibold text-fluid-xs tracking-wider transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:translate-y-0">
                SHOP
              </button>

              {/* Share Button with Popup */}
              <div className="relative">
                <button
                  onClick={() => setShowSharePopup(!showSharePopup)}
                  className="bg-slate-700/90 text-[#dcff66] rounded-xl p-3 min-w-[48px] flex items-center justify-center transition-all duration-300 hover:bg-slate-700 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:translate-y-0"
                  aria-label="Share"
                >
                  {showSharePopup ? (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="icon-fluid"
                    >
                      <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                    </svg>
                  ) : (
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="icon-fluid"
                    >
                      <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92 1.61 0 2.92-1.31 2.92-2.92s-1.31-2.92-2.92-2.92z" />
                    </svg>
                  )}
                </button>

                {/* Share Popup */}
                {showSharePopup && (
                  <div className="absolute bottom-full mb-3 right-0 bg-slate-800/95 backdrop-blur-md rounded-2xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-white/10 min-w-[200px]">
                    <div className="grid grid-cols-3 gap-3">
                      {/* Phone Icon */}
                      <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-0.5">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="icon-fluid text-[#dcff66]"
                        >
                          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                        </svg>
                      </button>

                      {/* Email Icon */}
                      <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-0.5">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="icon-fluid text-[#dcff66]"
                        >
                          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                        </svg>
                      </button>

                      {/* Facebook Icon */}
                      <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-0.5">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="icon-fluid text-[#dcff66]"
                        >
                          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
                        </svg>
                      </button>

                      {/* Twitter/X Icon */}
                      <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-0.5">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="icon-fluid text-[#dcff66]"
                        >
                          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                        </svg>
                      </button>

                      {/* Instagram Icon */}
                      <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-0.5">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="icon-fluid text-[#dcff66]"
                        >
                          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                        </svg>
                      </button>

                      {/* LinkedIn Icon */}
                      <button className="flex flex-col items-center gap-2 p-3 rounded-xl bg-slate-700/50 hover:bg-slate-700 transition-all duration-300 hover:-translate-y-0.5">
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="icon-fluid text-[#dcff66]"
                        >
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Announce Button */}
              <button
                className="bg-slate-700/90 text-[#dcff66] rounded-xl p-3 min-w-[48px] flex items-center justify-center transition-all duration-300 hover:bg-slate-700 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:translate-y-0"
                aria-label="Announce"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="icon-fluid"
                >
                  <path d="M12 1.75l6.5 3.75v7c0 4.15-2.87 8.03-6.5 9.25-3.63-1.22-6.5-5.1-6.5-9.25v-7L12 1.75M12 5l-4.5 2.6v4.9c0 3.1 2.16 6 4.5 6.9 2.34-.9 4.5-3.8 4.5-6.9V7.6L12 5m3 4l-4 4-2-2-1.5 1.5L11 16l5.5-5.5L15 9z" />
                </svg>
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* Footer Section - Separate */}
      <div className="w-full container-fluid">
        <div className="bg-[#dcff66]/95 backdrop-blur-md rounded-[40px] p-8 md:p-16 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] border border-white/10 panel-fluid">
          {/* Small Logo */}
          <div className="mb-12">
            <svg
              width="60"
              height="74"
              viewBox="0 0 143 176"
              className="logo-fluid-sm"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1.12269 4.52171C1.44937 2.11031 2.65497 1.91201 5.09118 1.76102C5.09118 1.76102 54.282 0.126865 56.1639 1.76102C58.0459 3.39518 59.5708 5.50348 58.0619 8.14512C56.553 10.7867 55.2423 51.0719 58.0619 56.6298C60.8815 62.1877 47.8819 62.9276 46.329 56.6298C44.7761 50.332 49.3485 6.85101 46.329 8.14512C43.3095 9.43922 2.67557 8.14512 2.67557 8.14512C0.986994 6.94234 0.819602 6.11514 1.12269 4.52171Z"
                fill="#353E43"
              />
              <path
                d="M138.866 4.52171C138.551 2.51861 137.334 1.91201 134.897 1.76102C132.461 1.61004 85.7066 0.126865 83.8246 1.76102C81.9426 3.39518 80.4177 5.50348 81.9266 8.14512C83.4355 10.7867 84.7462 51.0719 81.9266 56.6298C79.107 62.1877 92.1067 62.9276 93.6595 56.6298C95.2124 50.332 90.64 6.85101 93.6595 8.14512C96.679 9.43922 135.624 9.34789 137.313 8.14512C139.002 6.94234 139.181 6.52481 138.866 4.52171Z"
                fill="#353E43"
              />
              <path
                d="M14.3222 76.731C16.5007 85.2438 14.3222 133.67 14.3222 134.792C14.3222 135.913 52.8615 165 60.9089 167.144C68.9563 169.287 98.6958 166.971 101.284 167.144C103.872 167.316 133.895 135.396 134.897 134.792C135.9 134.188 130.357 78.7153 132.601 76.731C134.844 74.7468 136.677 75.1782 138.866 76.731C141.055 78.2839 144.679 130.478 141.314 134.792C137.949 139.105 114.829 170.422 108.272 171.371C101.715 172.32 79.0183 178.047 60.9089 174.132C37.4406 169.058 13.0282 152.65 9.05967 141.09C5.09118 129.529 6.98915 76.731 6.98915 76.731C6.98915 76.731 12.1438 68.2183 14.3222 76.731Z"
                fill="#353E43"
              />
            </svg>
          </div>

          {/* Cards Container - Centered */}
          <div className="flex justify-center items-center">
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl w-full">
              {/* BEFORE Card */}
              <div className="bg-slate-800/90 rounded-2xl p-6 text-center">
                <div className="flex justify-center mb-3">
                  <svg
                    className="logo-fluid-sm text-[#dcff66]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="8" cy="9" r="1.5" fill="#353E43" />
                    <circle cx="16" cy="9" r="1.5" fill="#353E43" />
                    <path
                      d="M8 16 Q12 14 16 16"
                      stroke="#353E43"
                      strokeWidth="1.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3 className="text-fluid-subtitle font-bold text-white mb-3">BEFORE</h3>
                <ul className="text-left text-white/90 space-y-2 text-fluid-small">
                  <li className="flex items-start gap-2">
                    <span className="text-[#dcff66] mt-1">•</span>
                    <span>
                      You have to hide who you are around the people closest to
                      you, constantly walking on egg shells.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#dcff66] mt-1">•</span>
                    <span>
                      You're dealing with negativity and feeling uncomfortable
                      in your own skin.
                    </span>
                  </li>
                </ul>
              </div>

              {/* NOW Card */}
              <div className="bg-slate-800/90 rounded-2xl p-6 text-center">
                <div className="flex justify-center mb-3">
                  <svg
                    className="logo-fluid-sm text-[#dcff66]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="8" cy="9" r="1.5" fill="#353E43" />
                    <circle cx="16" cy="9" r="1.5" fill="#353E43" />
                    <path
                      d="M8 14 Q12 16 16 14"
                      stroke="#353E43"
                      strokeWidth="1.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3 className="text-fluid-subtitle font-bold text-white mb-3">NOW</h3>
                <ul className="text-left text-white/90 space-y-2 text-fluid-small">
                  <li className="flex items-start gap-2">
                    <span className="text-[#dcff66] mt-1">•</span>
                    <span>You can now be yourself</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#dcff66] mt-1">•</span>
                    <span>
                      You are spreading acceptance and positivity in our
                      environment that creates a ripple effect on the whole
                      world.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
