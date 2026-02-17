"use client";

import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageBannerProps {
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
  backgroundImage?: string;
}

const PageBanner = ({
  title,
  description,
  breadcrumbs,
  backgroundImage,
}: PageBannerProps) => {
  return (
    <section data-sttr-wrapper>
      <div className="relative py-15 md:py-23 border-b border-card-border object-cover bg-[#E5E5E5]">
        {backgroundImage && (
          <div
            className="bg-cover bg-no-repeat bg-[50%_20%] border-b border-card-border object-cover absolute inset-0 hidden sm:block"
            style={{ backgroundImage: `url('${backgroundImage}')` }}
          />
        )}

        <div className="absolute inset-0 w-full sm:w-full lg:w-3/4 sm:bg-gradient-to-r sm:from-white/95 sm:via-white/85 sm:to-transparent bg-gradient-to-r from-white to-white/50" />

        <div className="container relative z-10">
          <div>
            <div className="flex gap-2 font-secondary" data-sttr-card>
              {breadcrumbs.map((item, index) => (
                <span key={index}>
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="text-base font-normal hover:text-title"
                    >
                      {item.label} &gt;
                    </Link>
                  ) : (
                    <span className="text-base font-normal">{item.label}</span>
                  )}
                </span>
              ))}
            </div>

            <h1
              className="font-bold py-1 md:py-4 text-3xl sm:text-[40px] md:text-5xl lg:text-6xl xl:text-7xl"
              data-sttr-card
            >
              {title}
            </h1>
            <p
              className="sm:max-w-120 md:max-w-160 text-base md:text-lg font-normal md:leading-7 font-secondary"
              data-sttr-card
            >
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PageBanner;
