const Contact = () => {
  return (
    <section id="contacts" class="py-12 text-black/80 dark:text-white md:py-20">
      <div class="container">
        <h2 class="title text-center">Get In Touch</h2>
        <div class="flex flex-col gap-10 mt-12 md:flex-row">
          <div class="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl h-fit md:w-1/2">
            <h5>Our Office</h5>
            <ul class="contactDetails">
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
                  class="lucide lucide-map-pin-icon lucide-map-pin"
                >
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </li>
              <li>
                <h6>Address</h6>
                <p>123 Business Avenue</p>
                <p>San Francisco, CA 94107</p>
              </li>
            </ul>
            <ul class="contactDetails">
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
                  class="lucide lucide-phone-icon lucide-phone"
                >
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
              </li>
              <li>
                <h6>Phone</h6>
                <p>+1(696) 123-4567</p>
              </li>
            </ul>
            <ul class="contactDetails">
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
                  class="lucide lucide-mail-icon lucide-mail"
                >
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
              </li>
              <li>
                <h6>Email</h6>
                <p>hello.myapp.com</p>
              </li>
            </ul>

            <h6 class="mb-6">Business Hours</h6>
            <ul class="contactHours">
              <li>
                <p>Monday - Friday</p>
              </li>
              <li>
                <p>9:00 AM - 2:00 PM</p>
              </li>
            </ul>
            <ul class="contactHours">
              <li>
                <p>Saturday</p>
              </li>
              <li>
                <p>10:00 AM - 2:00 PM</p>
              </li>
            </ul>
            <ul class="contactHours">
              <li>
                <p>Sunday</p>
              </li>
              <li>
                <p>Closed</p>
              </li>
            </ul>
          </div>
          <form
            action="index.html"
            class="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl h-fit md:w-1/2"
          >
            <div>
              <label>Full Name</label>
              <input type="text" />
            </div>
            <div>
              <label>Email Address</label>
              <input type="text" />
            </div>
            <div>
              <label>Message</label>
              <textarea rows="4"></textarea>
            </div>
            <button class="btn btn--blue w-full">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
