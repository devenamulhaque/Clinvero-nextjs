
import React from "react";
import Link from "next/link";
import Header from "@/components/Layouts/header/Header";
import Footer from "@/components/Layouts/Footer";
import Image from "next/image";
import errorImg from "@/../public/images/error.png";
export default function NotFound() {
  return (
    <>
        <Header />
            <section className="py-16 sm:py-24 lg:py-[140px]" >
                <div className="container">
                    <div className="max-w-[595px] mx-auto text-center">
                        <Image
                            className="text-center mx-auto inr-error-img"
                            src={errorImg}
                            alt="error"
                        />
                        <h2 className="font-bold text-2xl sm:leading-none sm:text-3xl md:text-5xl leading-none md:leading-none mt-8 md:mt-12 inr-error-ttl">Oops! Page can&apos;t be Found</h2>
                        <p className="max-w-[510px] mx-auto mt-3 md:mt-4 inr-error-ttl">Lorem ipsum dolor sit amet, consectetur lorem is adipiscing elit. Nibh other far far away sit of vulputate . </p>
                        <div className="inr-error-ttl mt-4 md:mt-6">
                            <Link href="/" className="h1-about-content-stgr btn btn-primary fz-16">Back to Home</Link>
                        </div>
                    </div>
                </div>
            </section>
        <Footer />
    </>
  );
}
