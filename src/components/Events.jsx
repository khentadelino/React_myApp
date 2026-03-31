import { useState } from "react";

const tabs = [
  { id: "tabs-1", label: "Upcoming" },
  { id: "tabs-2", label: "Past" },
  { id: "tabs-3", label: "Featured" },
];

const tabContents = {
  "tabs-1": [
    {
      title: "Digital Transformation Webinar - March 15, 2026",
      desc: "Learn the latest strategies in digital transformation for businesses of all sizes.",
    },
    {
      title: "UI/UX Workshop - April 10, 2026",
      desc: "Hands-on session for creating user-friendly web interfaces.",
    },
    {
      title: "SEO Strategy Bootcamp - May 5, 2026",
      desc: "Master the latest SEO techniques to boost online visibility.",
    },
  ],
  "tabs-2": [
    {
      title: "StartupHub Launch Event – Jan 2026",
      desc: "Showcased our latest project success stories with live demos.",
    },
    {
      title: "TechCorp Annual Meetup – Feb 2026",
      desc: "Shared insights on web development and marketing strategies.",
    },
    {
      title: "SEO Optimization Seminar – Dec 2025",
      desc: "Educational session on improving search engine performance.",
    },
  ],
  "tabs-3": [
    {
      title: "AI-Powered Analytics Webinar – March 2026",
      desc: "Exclusive session on integrating AI into business analytics.",
    },
    {
      title: "Client Success Spotlight – Jan 2026",
      desc: "Celebrating our clients' digital achievements with interactive demos.",
    },
  ],
};

const Events = () => {
  // Replaces: tabButtons.forEach + classList.add("active")
  const [activeTab, setActiveTab] = useState("tabs-1");

  return (
    <section className="py-12 md:py-20">
      <div className="container">
        <div className="max-w-200 mx-auto">
          <h2 className="title text-center">Events</h2>

          {/* Tab Buttons — replaces: querySelectorAll(".eventTab") + click listeners */}
          <div className="flex gap-5 justify-center bg-blue-500 p-5 text-white rounded-3xl mb-10">
            {tabs.map((tab) => (
              <h6
                key={tab.id}
                className={`eventTab cursor-pointer ${activeTab === tab.id ? "active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </h6>
            ))}
          </div>

          {/* Tab Contents — replaces: querySelectorAll(".eventItem") + classList toggle */}
          <div>
            {tabs.map((tab) => (
              <div
                key={tab.id}
                className={`eventItem ${activeTab === tab.id ? "active" : ""}`}
                id={`${tab.id}-details`}
              >
                <div className="eventItemWrap">
                  {tabContents[tab.id].map((card, i) => (
                    <div className="eventCard" key={i}>
                      <h5>{card.title}</h5>
                      <p>{card.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
