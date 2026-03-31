const Hero = () => {
  return (
    <section class="pt-35 pb-12 md:pt-44 md:pb-20">
      <div class="container">
        <div class="grid grid-cols-1 gap-12 items-center lg:grid-cols-2">
          <div>
            <img
              class="rounded-xl shadow-md object-cover"
              src="../images/banner-home.webp"
              alt="banner-home"
            />
          </div>
          <div>
            <span class="uppercase text-blue-600 font-bold">
              about our program
            </span>
            <h2 class="title">We Deliver Innovative Solutions</h2>
            <p class="mb-6">
              Founded in 2025, we help businesses transform their ideas into
              reality through cutting-edge technology and expert consulting
              services. Our team of 50+ professionals delivers measurable
              results.
            </p>
            <ul class="flex flex-col gap-4 md:flex-row">
              <li>
                <a class="btn btn--blue" href="#">
                  Learn More
                </a>
              </li>
              <li>
                <a class="btn btn--gray" href="#">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
