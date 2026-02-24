"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import { patientStories } from "@/data/patientStoriesData";
import PlayIcon from "@/components/icons/PlayIcon";

const PatientStorySlider = () => {
  return (
    <section className="border-t border-card-border section-spacing bg-gray-50" data-sttr-wrapper>
      <div className="container">
        <div className="relative pb-12 md:pb-0" data-sttr-card>
          <Swiper
            modules={[Navigation]}
            navigation={{
              nextEl: ".story-prev",
              prevEl: ".story-next",
            }}
            loop
            className="MySwiper"
          >
            {patientStories.map((story) => (
              <SwiperSlide key={story.id}>
                <div className="grid lg:grid-cols-2 gap-10 items-center">
                  <div className="relative">
                    <Image
                      className="aspect-9/8 lg:aspect-6/8 object-cover mx-auto lg:mx-0 rounded-3xl md:rounded-[40px] lg:rounded-[54px]"
                      src={story.slideImage}
                      alt={story.title}
                      width={600}
                      height={800}
                    />
                    <a
                      href={story.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute left-1/2 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                      <PlayIcon className="max-w-10 lg:max-w-15" />
                    </a>
                  </div>

                  <div className="lg:max-w-142">
                    <p className="text-title text-xl leading-normal">
                      {story.label}
                    </p>
                    <h2 className="font-bold leading-[1.2] pt-3">
                      {story.title}
                    </h2>
                    <p className="pt-5 font-normal text-title text-base sm:text-lg md:text-xl leading-normal">
                      {story.quote}
                    </p>
                    <div className="flex gap-3 pt-5 xl:pt-7.5 items-center">
                      <Image
                        className="max-w-15 rounded-2xl"
                        src={story.authorImage}
                        alt={story.authorName}
                        width={60}
                        height={60}
                      />
                      <div>
                        <p className="text-title text-base md:text-lg font-semibold">
                          {story.authorName}
                        </p>
                        <p className="text-sm leading-normal">
                          {story.authorRole}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Navigation Buttons */}
          <div className="absolute left-1/2 -bottom-5 sm:-bottom-8 xl:bottom-3 translate-x-1/2 lg:translate-x-16 z-10">
            <div className="flex gap-3 pt-10 md:pt-15 lg:pt-19 relative">
              <button className="story-next bg-container-border flex items-center justify-center rounded-2xl hover:bg-primary hover:text-white transition duration-300 w-16 h-16">
                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                  <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.5 12h-15m0 0l5.625-6M4.5 12l5.625 6" />
                </svg>
              </button>
              <button className="story-prev bg-container-border flex items-center justify-center w-16 h-16 rounded-2xl hover:bg-primary hover:text-white transition duration-300">
                <svg className="w-8 h-8" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
                  <path fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 12h16m0 0l-6-6m6 6l-6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PatientStorySlider;
