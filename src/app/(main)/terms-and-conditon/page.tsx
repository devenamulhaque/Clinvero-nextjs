"use client";
import BodyClass from '@/components/Layouts/BodyClass';
import PageBanner from '@/components/shortCode/PageBanner';
import React from 'react'
import { useStaggerAnimation } from '@/hooks/useStaggerAnimation';

const ContactPage = () => {

// Custom options
useStaggerAnimation({
	stagger: 0.1,
	duration: 0.8,
	waitForPreloader: false,
	start: 'top 70%',
	});

  return (
    <>

      <PageBanner
        title="Terms and Conditions"
        description="These terms govern your access and use of Clinvero's platform, services, and digital resources. Please review this document carefully."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Terms and Conditions" },
        ]}
        backgroundImage="/images/terms-condition/terms-banner.png"
      />


    <section className="section-spacing" data-sttr-wrapper>
			<div className="container">
				<div className="prose md:max-w-208.5 mx-auto prose-h5:text-title prose-h5:font-semibold prose-h5:leading-[1.4] prose-h5:font-secondary prose-p:leading-[1.6] prose-p:text-paragraph prose-p:text-base md:prose-p:text-lg prose-a:text-paragraph" data-sttr-card>
					<p>
						Welcome to Clinvero! These Terms of Service (“Terms”) govern your access and use of the Clinvero mobile application, website, and any other products or services provided by Clinvero Inc. (“Clinvero”, “we”, or “us”). By downloading, accessing, or using Clinvero, you agree to be bound by these Terms and our Privacy Policy. If you do not agree to these terms, please do not use Clinvero.
					</p>
					<h5>
						Account Registration
					</h5>
					<p>
						To use certain Clinvero services, you must create an account and provide accurate personal or professional information. You are entirely responsible for maintaining the confidentiality of your account credentials and restricting unauthorized access to your devices. Clinvero accounts are non-transferrable. You must promptly notify Clinvero of any unauthorized use or security breach related to your account.
					</p>
					<h5>
						License & Restrictions
					</h5>
					<p>
						Clinvero grants you a limited, non-exclusive, revocable license to use the application and services for your personal or internal business use only. This license is conditional upon your adherence to these Terms. You may not copy, modify, distribute, sell, or lease any part of our services or included software, nor may you reverse engineer or attempt to extract the source code of our technology without explicit written permission from Clinvero.
					</p>
					<h5>
						User Responsibilities
					</h5>
					<p>
						You are solely responsible for your use of Clinvero services in compliance with these Terms and all applicable international, national, state, and local laws and regulations, particularly those related to healthcare data privacy (such as HIPAA, GDPR, or similar standards). You agree not to use our services to violate intellectual property rights, engage in illegal activities, transmit harmful content, or introduce viruses or malware into the Clinvero system.
					</p>

					<ol>
						<li>
							Suspendisse fringilla.
						</li>
						<li>
							Mauris nec eros at ex luctus.
						</li>
						<li>
							Felis ut ultricies lacinia.
						</li>
						<li>
							Felis ut ultricies lacinia.
						</li>
					</ol>
					<h5>
						Third-Party Integration
					</h5>
					<p>
						Clinvero integrates with various third-party service providers, including financial institutions, Electronic Health Record (EHR) systems, and specialized medical databases, to facilitate account linking, transaction data access, data aggregation, and payment processing. You grant Clinvero permission to access and utilize this data strictly through secured connections per the respective third-party institution's terms and privacy policies, solely for the purpose of delivering the contracted Clinvero services.
					</p>
					<ul>
						<li>Felis ut ultricies lacinia.</li>
						<li>Mauris nec eros at ex luctus.</li>
						<li>Suspendisse fringilla.</li>
						<li>Lacinia porta vel eget erat.</li>
					</ul>
					<h5>
						Account Security
					</h5>
					<p>
						You are responsible for keeping your login credentials secure and promptly notifying us immediately of any unauthorized use or compromise of your account. Clinvero employs industry-standard security protocols but will not be liable for any losses arising from account compromise due to your failure to maintain adequate security or due to actions taken under your credentials.
					</p>
					<h5>
						User Content
					</h5>
					<p>
						Any feedback, comments, clinical observations, or ideas you provide about Clinvero become the exclusive property of Clinvero, and you relinquish any and all intellectual property rights over them upon submission. We have no obligation to review user content for clinical or technical accuracy and make no representation or warranty regarding the reliability of user-provided information.
					</p>
					<h5>
						Paid Services & Fees
					</h5>
					<p>
						Certain premium Clinvero features, subscriptions, or professional services require payment of fees, which will be clearly disclosed to you prior to purchase. You agree to pay all applicable fees and taxes associated with your use. Clinvero reserves the right to adjust pricing and billing methods at any time, provided that reasonable notice is given for any substantial changes to recurring fees.
					</p>
					<h5>
						Third-Party Links & Content
					</h5>
					<p>
						Clinvero services may contain links to, or content from, third parties that are provided for convenience and reference only. We do not endorse, sponsor, or warrant the accuracy or safety of any third-party content, products, or services accessed through our platform, and we are not responsible for their compliance or liabilities.
					</p>
					<h5>
						Termination
					</h5>
					<p>
						We may suspend or permanently terminate your Clinvero account and access immediately if we believe you have violated these Terms, engaged in fraudulent activity, or compromised the security of the platform. Upon termination, any licenses granted by Clinvero will immediately cease, and you must discontinue all use of the services. All accrued liabilities prior to termination shall survive.
					</p>
					<h5>
						Disclaimers & Limitations
					</h5>
					<p>
						Clinvero services are provided on an "as is" and "as available" basis without warranties of any kind, whether express or implied. We specifically disclaim all liability, including but not limited to, warranties of merchantability, fitness for a particular purpose, and non-infringement. Clinvero is not responsible for any direct, indirect, incidental, punitive, or consequential damages related to your use or inability to use the services, even if Clinvero has been advised of the possibility of such damages.
					</p>
					<h5>
						Governing Law
					</h5>
					<p>
						These Terms shall be governed by and construed under the laws of United Arab Emirates. Any dispute arising out of or relating to these Terms will be subject to binding arbitration conducted in accordance with the rules of Clinvero LLC, unless otherwise agreed upon in writing.
					</p>
					<h5>
						Modifications
					</h5>
					<p>
						Clinvero reserves the unilateral right to modify these Terms at any time by posting the updated version, which will be effective immediately upon posting. We encourage you to review the Terms periodically. By continuing to use Clinvero after any changes have been made and posted, you expressly accept the revised Terms of Service.
					</p>
					<p>
						By continuing to use Clinvero after any changes, you accept the revised Terms of Service.
					</p>
					<h5>
						Contact Us
					</h5>
					<p>
						For any questions, concerns, or inquiries about these Terms of Services, please contact our legal team at:
						<a href="javascript:void(0)">
							terms@clinvero.com.
						</a>
					</p>
					<p>
						This covers key elements like account registration, license terms, user conduct, third-party integration, security, fees, disclaimers, governing laws and the right for Clinvero to modify the terms as needed. Please review carefully with your legal team and modify as necessary. Let me know if any sections need clarification or expansion.
					</p>
				</div>
			</div>
		</section>





      
    </>
  );
};

export default ContactPage;
