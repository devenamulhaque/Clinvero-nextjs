import Image from "next/image";
import Link from "next/link";
import { homeServices } from "@/data/homeServicesData";

const ServiceArrow = () => (
  <svg className="max-w-10 md:max-w-15" width="63" height="63" viewBox="0 0 63 63" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M43.5745 44.625L56.6992 31.5L43.5742 18.375" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6.30078 31.5L56.7008 31.5" stroke="#0D0D0D" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ServicesOverview = () => {
  return (
    <section className="section-spacing bg-gray-50" data-sttr-wrapper>
      <div className="container">
        <p className="text-xl text-title" data-sttr-card>OUR SERVICES</p>

        <div>
          {homeServices.map((service, index) => (
            <div key={service.id} data-sttr-card>
              <Link
                href={service.href}
                className={`group flex justify-between items-center relative ${
                  index < homeServices.length - 1 ? "border-b border-container-border" : ""
                }`}
              >
                <div className="flex items-center justify-between py-8">
                  <div className="flex items-center justify-between gap-8 sm:gap-20 md:gap-25 lg:gap-40">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold text-title">
                      {service.number}
                    </h2>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold text-title">
                      {service.title}
                    </h2>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="absolute right-25">
                    <Image
                      className="hidden sm:block max-w-51 rounded-4xl object-cover opacity-0 scale-95 translate-y-4 rotate-[6.03deg] transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0"
                      src={service.image}
                      alt={service.title}
                      width={204}
                      height={250}
                    />
                  </div>
                  <div>
                    <ServiceArrow />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesOverview;
