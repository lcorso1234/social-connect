import React, { useMemo, useState } from "react";

const filters = ["Marketing", "Branding", "Technology", "Business"];

const allVideos = [
  {
    title: "The Rhythm of Launch Campaigns",
    description:
      "A behind-the-scenes look at how we storyboard, script, and shoot high-energy ads that cut through crowded feeds.",
    category: "Marketing",
    duration: "08:32",
  },
  {
    title: "Brand Systems That Scale",
    description:
      "Keeping typography, color, and motion consistent across platforms without losing the heartbeat of your brand.",
    category: "Branding",
    duration: "06:18",
  },
  {
    title: "Designing With Figma Components",
    description:
      "Watch our product squad wireframe and prototype a zero-to-one concept using a shared component library.",
    category: "Technology",
    duration: "09:45",
  },
  {
    title: "Story-Driven Product Demos",
    description:
      "We pair narrative arcs with screen capture to help complex features feel intuitive and exciting to new customers.",
    category: "Marketing",
    duration: "07:04",
  },
  {
    title: "Team Retro: Lessons From Q2",
    description:
      "An honest, camera-on debrief where the crew talks wins, misses, and the rituals that keep collaboration healthy.",
    category: "Business",
    duration: "05:56",
  },
  {
    title: "Motion Theory For Social",
    description:
      "Our motion director breaks down timing, easing, and transitions that make short-form content feel premium.",
    category: "Branding",
    duration: "04:47",
  },
];

function VideosPage({ onBack }) {
  const [activeFilter, setActiveFilter] = useState(filters[0]);

  const filteredVideos = useMemo(
    () => allVideos.filter((video) => video.category === activeFilter),
    [activeFilter]
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-800 to-slate-900 flex flex-col items-center gap-10 p-5">
      <div className="w-full container-fluid">
        <div className="bg-[#dcff66]/95 backdrop-blur-md rounded-[40px] p-8 md:p-16 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] border border-white/10 panel-fluid flex flex-col">
          <div className="flex flex-col flex-1 mb-10">
            <div className="grid md:grid-cols-2 gap-12 mb-auto">
              <div className="flex flex-col justify-center">
                <button
                  onClick={onBack}
                  className="self-start mb-8 bg-slate-800 text-[#dcff66] px-6 py-2 rounded-xl font-semibold hover:bg-slate-700 transition-colors"
                >
                  ← Back to Home
                </button>
                <h1 className="text-fluid-title font-black text-slate-800 leading-tight mb-5 tracking-tight">
                  Dive into the creative vault.
                </h1>
                <p className="text-fluid-subtitle text-slate-800">
                  Watch the sessions, case studies, and live breakdowns that
                  guide how we build bold work for rebellious brands.
                </p>
              </div>

              <div className="flex flex-col justify-between">
                <div className="space-y-4 text-fluid-body text-slate-800 leading-relaxed">
                  <p>
                    Curated playlists cover the messy middle of ideation, the
                    polish of production, and the rituals that keep our studio
                    human. Every drop is filmed with the same neon energy that
                    flows through our tees.
                  </p>
                  <p>
                    Choose a track and settle in. Each video comes with tactics
                    you can ship today and inspiration to keep your weird flame
                    lit for tomorrow.
                  </p>
                </div>

                <div className="flex justify-end mt-8">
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
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="bg-slate-700/85 backdrop-blur-md rounded-3xl px-6 py-4 shadow-[0_4px_16px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.1)] border border-white/5 w-full md:w-fit flex flex-wrap items-center justify-center gap-3">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`bg-white/10 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-2 text-[#dcff66] font-semibold text-fluid-xs tracking-wider transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.3)] active:translate-y-0 ${
                    activeFilter === filter ? "bg-white/20 text-[#dcff66]" : ""
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full container-fluid">
        <div className="bg-[#dcff66]/95 backdrop-blur-md rounded-[40px] p-8 md:p-16 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] border border-white/10 panel-fluid">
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

          <div className="flex justify-center items-center">
            <div className="grid md:grid-cols-2 gap-6 max-w-3xl w-full">
              {filteredVideos.map((video) => (
                <article
                  key={video.title}
                  className="bg-slate-800/90 rounded-2xl p-6 text-white flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="uppercase text-fluid-xs tracking-[0.3em] text-white/60">
                      {video.category}
                    </span>
                    <span className="text-fluid-xs text-[#dcff66]">{video.duration}</span>
                  </div>
                  <h3 className="text-fluid-subtitle font-bold mb-4 leading-snug text-white">
                    {video.title}
                  </h3>
                  <p className="text-fluid-small text-white/80 leading-relaxed mb-6">
                    {video.description}
                  </p>
                  <button className="mt-auto bg-[#dcff66] text-slate-800 px-6 py-2 rounded-lg font-semibold hover:bg-[#c5e655] transition-colors">
                    Watch now
                  </button>
                </article>
              ))}
            </div>
           </div>
         </div>
       </div>
     </div>
   );
 }
 
 export default VideosPage;
