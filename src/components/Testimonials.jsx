import { useEffect, useRef } from "react";

const Testimonials = () => {
  const sliderRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  useEffect(() => {
    let slider;
    import("tiny-slider/src/tiny-slider").then(({ tns }) => {
      slider = tns({
        container: sliderRef.current,
        items: 1,
        slideBy: 1,
        speed: 400,
        autoplay: true,
        autoplayTimeout: 4000,
        nav: false,
        autoplayButtonOutput: false,
        rewind: true,
        controls: false,
      });

      // Wire our custom buttons to the slider instance
      prevRef.current?.addEventListener("click", () => slider.goTo("prev"));
      nextRef.current?.addEventListener("click", () => slider.goTo("next"));
    });
  });

  return (
    <section className="py-12 md:py-20">
      <div className="container">
        <h2 className="title text-center">Client Testimonials</h2>

        {/* Wrapper */}
        <div className="max-w-3xl mx-auto">
          {/* Slider — ref attached directly to the container div */}
          <div ref={sliderRef}>
            {/* Item 1 */}
            <div className="testimonialItem">
              <img src="../images/testimonials-1.webp" alt="Sarah Johnson" />
              <p>
                "The team delivered our project ahead of schedule with
                exceptional quality. Our online sales increased by 120% within
                three months!"
              </p>
              <h6>Sarah Johnson</h6>
              <p>Marketing Director, TechCorp</p>
            </div>

            {/* Item 2 */}
            <div className="testimonialItem">
              <img src="../images/testimonials-2.webp" alt="Michael Chen" />
              <p>
                "From design to deployment, their attention to detail was
                impressive. They became true partners in our digital
                transformation journey."
              </p>
              <h6>Michael Chen</h6>
              <p>CEO, StartupHub</p>
            </div>

            {/* Item 3 */}
            <div className="testimonialItem">
              <img src="../images/testimonials-3.webp" alt="Emma Rodriguez" />
              <p>
                "Their SEO strategy tripled our organic traffic in 6 months.
                We've seen a dramatic improvement in lead quality and conversion
                rates."
              </p>
              <h6>Emma Rodriguez</h6>
              <p>CMO, GrowthSolutions</p>
            </div>
          </div>

          {/* Controls — outside the slider div so tns never clones them */}
          <div className="relative">
            <div className="absolute bottom-40 -left-5 -translate-y-1/2 z-30">
              <button
                ref={prevRef}
                className="shadow-md w-10 h-10 rounded-full bg-white text-black text-2xl cursor-pointer flex items-center justify-center hover:bg-gray-100 transition"
              >
                &#8249;
              </button>
            </div>
            <div className="absolute bottom-40 -right-5 -translate-y-1/2 z-30">
              <button
                ref={nextRef}
                className="shadow-md w-10 h-10 rounded-full bg-white text-black text-2xl cursor-pointer flex items-center justify-center hover:bg-gray-100 transition"
              >
                &#8250;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
