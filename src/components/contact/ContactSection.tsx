import LightIcon from '@/components/icons/LightIcon';
import TechnicalIcon from '@/components/icons/TechnicalIcon';
import React from 'react';
import ContactForm from '@/components/contact/ContactForm';

const ContactSection = () => {
  return (


    <>
    
    
    <section id="contactFormSection" className="section-spacing" data-sttr-wrapper>
	<div className="container">
		<div className="flex flex-wrap justify-center items-start lg:grid lg:grid-cols-2 gap-10 lg:gap-8">
			
            <div id="stickyContent" className="lg:max-w-135 lg:sticky lg:top-8 lg:self-start">
				<div data-sttr-card>
					<span className="text-xl font-normal text-title leading-[1.4]">
						SCHEDULE CONSULTATION
					</span>
					<h2 className="pt-3 font-bold leading-[1.2] text-2xl sm:text-3xl sm:text-4xl lg:text-5xl xl:text-[56px]">
						Why Schedule Your Strategic Solution Briefing?
					</h2>
					<p className="pt-6 text-lg font-normal leading-[1.4]">
						We are dedicated to providing personalized expert guidance to address your specific clinical or operational challenges. Whether you are a healthcare professional, a technical partner, or evaluating our platform, our team is here to assist you every step of the way toward clinical excellence.
					</p>
				</div>
				<div className="grid sm:grid-cols-2 gap-4 pt-10 md:pt-15 lg:pt-20" data-sttr-card>
					<div className="">
						<div className="bg-title w-16 h-16 items-center flex justify-center rounded-2xl">
                			<LightIcon />
						</div>
						<h4 className="pt-8 font-bold text-xl md:text-2xl">
							Solution Planning
						</h4>
						<p className="pt-2 font-normal text-base">
							We are dedicated to offering personalized guidance.
						</p>
					</div>

					<div className="">
						<div className="bg-title w-16 h-16 items-center flex justify-center rounded-2xl">
                            <TechnicalIcon />
						</div>
						<h4 className="pt-8 font-bold text-xl md:text-2xl">
							Technical Deployment
						</h4>
						<p className="pt-2 font-normal text-base">
							Discuss implementation strategies, integration timelines, and custom config.
						</p>
					</div>
				</div>
			</div>


            {/* Contact Form */}
            <ContactForm />

		</div>
	</div>
</section>





    </>


  )
}

export default ContactSection