
import Image from "next/image";
import InsightsIcon from "@/components/icons/InsightsIcon";
import Button from "@/components/shortCode/ui/Button";
import GridIcon from "@/components/icons/GridIcon";
import WorldHealth from "@/components/icons/WorldHealth";
import TopRatedLogo from "@/components/icons/TopRatedLogo";


const HeroBanner = () => {


  return (

    <section className="px-4 sm:px-5 lg:px-6">
      <div
        className="container rounded-4xl bg-cover bg-center bg-no-repeat mt-5 ml-5 mr-5 pl-10"
        style={{ backgroundImage: "url('/images/home-page/Hero-banner.png')" }} 
        data-sttr-wrapper
      >
        <div className="py-15 grid lg:flex gap-10">
          {/* Left Content */}
          <div className="lg:w-1/2 grid lg:flex flex-col text-center lg:text-left justify-center lg:pt-0">
            <div data-sttr-card>
              <h1 className="text-4xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1]">
                Where Healing Meets Excellence
              </h1>
              <p className="text-white text-lg mt-6 max-w-lg">
                Advanced medical care for a healthier tomorrow. Trust our team of
                world-class specialists to provide compassionate treatment
                designed for precise diagnosis and your long-term wellness.
              </p>
            </div>

            <div className="pt-4" data-sttr-card>
              <Button href="/service" variant="secondary">
                Get Service
              </Button>
            </div>

            {/* Trust Badges - Desktop */}
            <div className="mt-auto pt-10 lg:pt-20 hidden lg:block" data-sttr-card>
              <div className="bg-white rounded-3xl w-full sm:w-auto py-5 sm:py-7 px-6 xl:px-9 inline-flex justify-center items-center gap-6 sm:gap-4 xl:gap-6">
                <div>
                  <WorldHealth />
                </div>
                <div className="hidden sm:block h-8 w-px bg-gray-300" />
                <div>
                  <TopRatedLogo />
                </div>
              </div>
            </div>
          </div>

          {/* Right Cards - Desktop */}
          <div className="lg:w-1/2 hidden lg:flex flex-col sm:flex-row items-end justify-center lg:justify-end gap-6 mt-10 lg:mt-auto">
            {/* Insights Card */}
            <div className="bg-white p-6 rounded-4xl w-full sm:h-75 sm:w-69 relative" data-sttr-card>
              <div className="flex justify-between items-start pb-7">
                <div className="flex items-center gap-2 font-bold text-title">
                  <InsightsIcon />
                  Insights
                </div>
                <p className="text-xs font-semibold border border-gray-200 px-3 py-1 rounded-full transition">
                  Explore
                </p>
              </div>
              <h4 className="font-bold text-title">
                Treatment Driven by Compassion
              </h4>
              <p className="pt-3">
                From personalized recovery plans to advanced follow-ups.
              </p>
              <div className="flex justify-between items-end pt-4">
                <h3 className="font-bold text-title">99%</h3>
                <GridIcon />
              </div>
            </div>

            {/* Doctor Card */}
            <div className="bg-white hidden p-4 rounded-4xl w-full sm:w-69 h-75 sm:flex flex-col relative" data-sttr-card>
              <div className="mb-2 px-2 pt-2">
                <h4 className="font-bold text-title">250+</h4>
                <p>
                  Specialized
                  <br />
                  Doctors
                </p>
              </div>
              <div className="absolute inset-0 z-0 flex items-end justify-center">
                <Image
                  src="/images/home-page/path88.png"
                  alt=""
                  width={276}
                  height={300}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="absolute bottom-0 z-10">
                <Image
                  src="/images/home-page/hero-page-011.png"
                  alt="Dr. Elena"
                  width={250}
                  height={300}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="flex flex-col items-center justify-center lg:hidden pb-10" data-sttr-wrapper>
        <div className="flex flex-col sm:flex-row gap-5 sm:gap-10 pt-10">
          <div className="bg-white p-4 sm:p-6 rounded-4xl w-full h-75 max-w-[270px] mx-auto sm:w-69 relative shadow-xl" data-sttr-card>
            <div className="flex justify-between items-start pb-7">
              <div className="flex items-center gap-2 font-bold text-title">
                <InsightsIcon />
                Insights
              </div>
              <p className="text-xs font-semibold border border-gray-200 px-3 py-1 rounded-full hover:bg-black hover:text-white transition">
                Explore
              </p>
            </div>
            <h4 className="font-bold text-title">
              Treatment Driven by Compassion
            </h4>
            <p className="pt-3">
              From personalized recovery plans to advanced follow-ups.
            </p>
            <div className="flex justify-between items-end border-t border-gray-100 pt-4">
              <h3 className="font-bold text-title">99%</h3>
              <GridIcon />
            </div>
          </div>

          <div className="bg-white p-4 rounded-4xl w-full max-w-[270px] mx-auto sm:w-69 h-75 sm:flex flex-col relative shadow-xl" data-sttr-card>
            <div className="mb-2 px-2 pt-2">
              <h4 className="font-bold text-title">250+</h4>
              <p>
                Specialized
                <br />
                Doctors
              </p>
            </div>
            <div className="absolute inset-0 z-0 flex items-end justify-center">
              <Image
                src="/images/home-page/path88.png"
                alt=""
                width={276}
                height={300}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="absolute bottom-0 z-10">
              <Image
                src="/images/home-page/hero-page-011.png"
                alt="Dr. Elena"
                width={250}
                height={300}
              />
            </div>
          </div>
        </div>

        {/* Mobile Trust Badges */}
        <div className="lg:pt-20 shadow-xl mt-10 w-fit rounded-2xl" data-sttr-card>
          <div className="bg-white rounded-3xl w-full sm:w-auto py-5 sm:py-7 px-6 xl:px-9 inline-flex justify-center items-center gap-6 sm:gap-4 xl:gap-6">
            <div>
              <WorldHealth />
            </div>
            <div className="hidden sm:block h-8 w-px bg-gray-300" />
            <div>
              <TopRatedLogo />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
