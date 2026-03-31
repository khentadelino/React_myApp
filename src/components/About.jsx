import React from "react";

const About = () => {
  return (
    <section id="about" class="py-12 md:py-20">
      <div class="container">
        <div class="grid grid-cols-1 gap-12 items-center lg:grid-cols-2">
          <img
            class="rounded-xl shadow--md object-cover"
            src="../images/about-home.webp"
            alt="about-home"
          />
          <div>
            <h2 class="title">About Company</h2>
            <p class="mb-6">
              Founded in 2025, we help businesses transform their ideas into
              reality through cutting-edge technology and expert consulting
              services. Our team of 50+ professionals delivers measurable
              results.
            </p>
            <ul>
              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2563eb"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-check-icon lucide-check"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <p>10+ years combined industry experience</p>
              </li>

              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2563eb"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-check-icon lucide-check"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <p>50+ successful projects delivered</p>
              </li>

              <li>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2563eb"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-check-icon lucide-check"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <p>Client-focused approach with 24/7 support</p>
              </li>
            </ul>
            <a href="#" class="btn btn--blue">
              Learn more About Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
