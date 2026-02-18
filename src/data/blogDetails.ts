export interface BlogDetail {
  id: number;
  slug: string;
  category: string;
  title: string;
  author: string;
  date: string;
  mainImage: string;
  content: string;
}

export const BLOG_DETAILS: BlogDetail[] = [
  {
    id: 1,
    slug: "designing-for-clinicians-ux-drives-successful-tech",
    category: "Health Technology",
    title: "Designing for Clinicians: Why User Experience Drives Successful Tech",
    author: "Dr. Elara Vance",
    date: "November 23, 2024",
    mainImage: "/images/blog-details-1/blog-detail-001.png",
    content: `
      <p>
        This page demonstrates some basic elements and typography that you will use frequently within your blog. Explore the versatile and customizable elements available in our theme, designed to enhance your site's functionality and aesthetics. From buttons and icons to advanced layout options, each element is crafted to support and elevate your content.
      </p>
      <h1>H1 Heading</h1>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h2>H2 Heading</h2>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h3>H3 Heading</h3>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h4>H4 Heading</h4>
      <p>
        Donec tempor arcu quis ex gravida pellentesque. Quisque eros augue, placerat non tincidunt id, posuere et mauris. Mauris porta sollicitudin feugiat.
      </p>
      <h5>H5 Heading</h5>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h6>H6 Heading</h6>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h6>Image Example</h6>
      <p>
        Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nunc lacinia dapibus dui, at iaculis metus condimentum ac. Mauris nibh eros, tincidunt eu semper in, accumsan scelerisque dolor. Phasellus molestie suscipit ornare. Nulla dapibus interdum lacus, in ornare ex efficitur vel.
      </p>
      <img src="/images/blog-details-1/blog-detail-002.png" alt="blog-details">
      <span class="block text-center not-prose pt-4">
        Photo by <a href="#" class="text-primary">Galina Nelyubova</a> / <a href="#" class="text-primary">Unsplash</a>
      </span>
      <p>
        Integer sit amet justo tortor. Nullam eget metus in elit convallis mollis. Ut a arcu neque. Vestibulum consequat ut mi vel tincidunt. Donec tincidunt diam tellus, eget rutrum turpis accumsan a. In convallis eu tortor a euismod. Donec lobortis gravida viverra.
      </p>
      <h4>Gallery Example</h4>
      <div class="flex flex-col gap-6">
        <div class="flex flex-col md:flex-row gap-6 justify-center not-prose">
          <img class="w-full max-w-full md:w-1/2 md:max-w-none object-cover md:rounded-4xl" src="/images/blog-details-1/blog-detail-003.png" alt="blog-details">
          <img class="w-full max-w-full md:w-1/2 md:max-w-none object-cover md:rounded-4xl" src="/images/blog-details-1/blog-detail-004.png" alt="blog-details">
        </div>
        <img class="mt-0" src="/images/blog-details-1/blog-detail-005.png" alt="blog-details">
      </div>
      <p>
        Donec sed porta diam. Cras scelerisque, lorem consectetur consequat blandit, orci justo consectetur lacus, sed sodales nisi augue vel leo. Nullam non eleifend lacus, commodo pulvinar tortor. Vestibulum a sem et urna consectetur eleifend.
      </p>
      <h6>Unordered list</h6>
      <p>
        Donec tincidunt faucibus enim, non malesuada enim blandit vel. Nunc eu metus consequat, tempor magna sit amet, porttitor arcu. Nulla auctor odio tincidunt, tincidunt ipsum vitae, accumsan lectus.
      </p>
      <ul>
        <li>Felis ut ultricies lacinia.</li>
        <li>Mauris nec eros at ex luctus.</li>
        <li>Suspendisse fringilla.</li>
        <li>Lacinia porta vel eget erat.</li>
      </ul>
      <h6>Ordered list</h6>
      <p>
        Donec tincidunt faucibus enim, non malesuada enim blandit vel. Nunc eu metus consequat, tempor magna sit amet, porttitor arcu. Nulla auctor odio tincidunt, tincidunt ipsum vitae, accumsan lectus.
      </p>
      <ol>
        <li>Suspendisse fringilla.</li>
        <li>Mauris nec eros at ex luctus.</li>
        <li>Felis ut ultricies lacinia.</li>
        <li>Felis ut ultricies lacinia.</li>
      </ol>
      <h6>Blockquotes</h6>
      <p>
        Vivamus vulputate sapien vitae nisl tempus laoreet. Fusce non eros risus. Sed tristique ex tellus, id tempus turpis ultricies ac. In porttitor, sem in scelerisque convallis, massa quam facilisis mauris, vitae faucibus est arcu eget magna.
      </p>
      <blockquote class="relative not-prose bg-primary rounded-3xl p-6 md:p-9 lg:p-11 italic">
        <p class="m-0 pl-6 text-white font-bold text-base sm:text-lg md:text-xl lg:text-2xl leading-[1.4] border-l-4">
          Green building practices not only reduce environmental impact but also contribute to healthier living spaces. Green building practices not only reduce environmental impact but also contribute.
        </p>
        <div class="absolute right-7.5 -bottom-2">
          <svg width="100" height="62" viewBox="0 0 120 62" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path opacity="0.2" d="M67.0272 25.3891C67.0272 10.4942 77.1829 -3.69931e-06 92.0778 -2.39715e-06C107.988 -1.00621e-06 119.498 12.8638 119.498 33.1751C119.498 61.6109 100.541 83.6148 73.4591 87L73.4591 70.751C88.0156 68.0428 98.1712 58.9027 98.1712 47.0545C95.463 48.07 92.4163 48.7471 88.6926 48.7471C76.5058 48.7471 67.0272 39.9455 67.0272 25.3891ZM5.3862e-06 25.3891C6.68835e-06 10.4942 10.1556 -9.55902e-06 25.0506 -8.25686e-06C40.9611 -6.86592e-06 52.4708 12.8638 52.4708 33.1751C52.4708 61.6109 33.5136 83.6148 6.4319 87L6.4319 70.751C20.9883 68.0428 31.4825 58.9027 31.4825 46.7159C28.7743 48.07 25.7276 48.7471 22.0039 48.7471C9.81712 48.7471 4.11363e-06 39.9455 5.3862e-06 25.3891Z" fill="white"/>
          </svg>
        </div>
      </blockquote>
      <p>
        Nunc tristique, est vitae sollicitudin iaculis, erat nibh vulputate ligula, quis ullamcorper felis turpis ut lorem. Duis vehicula accumsan iaculis. Suspendisse ultricies urna metus, ut porta tortor convallis vitae.
      </p>
      <h6>Video cards</h6>
      <div class="relative not-prose">
        <img class="w-full rounded-3xl" src="/images/blog-details-1/blog-detail-006.png" alt="blog-details">
        <a href="https://www.youtube.com/watch?v=nNjYd1Qh1Ws" class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer">
          <svg width="61" height="65" viewBox="0 0 61 65" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_d_2323_4694)">
              <path d="M35.5 10.1611C49.56 18.2787 56.59 22.3374 56.59 28.3477C56.59 34.3579 49.56 38.4166 35.5 46.5342C21.44 54.6517 14.41 58.7105 9.205 55.7054C4 52.7003 4 44.5827 4 28.3477C4 12.1126 4 3.99502 9.205 0.989912C14.41 -2.0152 21.44 2.04358 35.5 10.1611Z" fill="white"/>
            </g>
            <defs>
              <filter id="filter0_d_2323_4694" x="0" y="0" width="60.5898" height="64.6953" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="4"/>
                <feGaussianBlur stdDeviation="2"/>
                <feComposite in2="hardAlpha" operator="out"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2323_4694"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2323_4694" result="shape"/>
              </filter>
            </defs>
          </svg>
        </a>
      </div>
    `,
  },
  {
    id: 2,
    slug: "bridging-the-divide-telehealth-expand-care",
    category: "Telemedicine",
    title: "Bridging the Divide: Utilizing Telehealth to Expand Better Care",
    author: "Noah Harris",
    date: "November 23, 2024",
    mainImage: "/images/blog-details-1/blog-detail-002.png",
    content: `
      <p>
        This page demonstrates some basic elements and typography that you will use frequently within your blog. Explore the versatile and customizable elements available in our theme, designed to enhance your site's functionality and aesthetics. From buttons and icons to advanced layout options, each element is crafted to support and elevate your content.
      </p>
      <h1>H1 Heading</h1>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h2>H2 Heading</h2>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h3>H3 Heading</h3>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h4>H4 Heading</h4>
      <p>
        Donec tempor arcu quis ex gravida pellentesque. Quisque eros augue, placerat non tincidunt id, posuere et mauris. Mauris porta sollicitudin feugiat.
      </p>
      <h5>H5 Heading</h5>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h6>H6 Heading</h6>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h6>Image Example</h6>
      <p>
        Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nunc lacinia dapibus dui, at iaculis metus condimentum ac. Mauris nibh eros, tincidunt eu semper in, accumsan scelerisque dolor. Phasellus molestie suscipit ornare. Nulla dapibus interdum lacus, in ornare ex efficitur vel.
      </p>
      <img src="/images/blog-details-1/blog-detail-002.png" alt="blog-details">
      <span class="block text-center not-prose pt-4">
        Photo by <a href="#" class="text-primary">Galina Nelyubova</a> / <a href="#" class="text-primary">Unsplash</a>
      </span>
      <p>
        Integer sit amet justo tortor. Nullam eget metus in elit convallis mollis. Ut a arcu neque. Vestibulum consequat ut mi vel tincidunt. Donec tincidunt diam tellus, eget rutrum turpis accumsan a. In convallis eu tortor a euismod. Donec lobortis gravida viverra.
      </p>
      <h4>Gallery Example</h4>
      <div class="flex flex-col gap-6">
        <div class="flex flex-col md:flex-row gap-6 justify-center not-prose">
          <img class="w-full max-w-full md:w-1/2 md:max-w-none object-cover md:rounded-4xl" src="/images/blog-details-1/blog-detail-003.png" alt="blog-details">
          <img class="w-full max-w-full md:w-1/2 md:max-w-none object-cover md:rounded-4xl" src="/images/blog-details-1/blog-detail-004.png" alt="blog-details">
        </div>
        <img class="mt-0" src="/images/blog-details-1/blog-detail-005.png" alt="blog-details">
      </div>
      <p>
        Donec sed porta diam. Cras scelerisque, lorem consectetur consequat blandit, orci justo consectetur lacus, sed sodales nisi augue vel leo. Nullam non eleifend lacus, commodo pulvinar tortor. Vestibulum a sem et urna consectetur eleifend.
      </p>
      <h6>Unordered list</h6>
      <p>
        Donec tincidunt faucibus enim, non malesuada enim blandit vel. Nunc eu metus consequat, tempor magna sit amet, porttitor arcu. Nulla auctor odio tincidunt, tincidunt ipsum vitae, accumsan lectus.
      </p>
      <ul>
        <li>Felis ut ultricies lacinia.</li>
        <li>Mauris nec eros at ex luctus.</li>
        <li>Suspendisse fringilla.</li>
        <li>Lacinia porta vel eget erat.</li>
      </ul>
      <h6>Ordered list</h6>
      <p>
        Donec tincidunt faucibus enim, non malesuada enim blandit vel. Nunc eu metus consequat, tempor magna sit amet, porttitor arcu. Nulla auctor odio tincidunt, tincidunt ipsum vitae, accumsan lectus.
      </p>
      <ol>
        <li>Suspendisse fringilla.</li>
        <li>Mauris nec eros at ex luctus.</li>
        <li>Felis ut ultricies lacinia.</li>
        <li>Felis ut ultricies lacinia.</li>
      </ol>
      <h6>Blockquotes</h6>
      <p>
        Vivamus vulputate sapien vitae nisl tempus laoreet. Fusce non eros risus. Sed tristique ex tellus, id tempus turpis ultricies ac. In porttitor, sem in scelerisque convallis, massa quam facilisis mauris, vitae faucibus est arcu eget magna.
      </p>
      <blockquote class="relative not-prose bg-primary rounded-3xl p-6 md:p-9 lg:p-11 italic">
        <p class="m-0 pl-6 text-white font-bold text-base sm:text-lg md:text-xl lg:text-2xl leading-[1.4] border-l-4">
          Green building practices not only reduce environmental impact but also contribute to healthier living spaces. Green building practices not only reduce environmental impact but also contribute.
        </p>
        <div class="absolute right-7.5 -bottom-2">
          <svg width="100" height="62" viewBox="0 0 120 62" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path opacity="0.2" d="M67.0272 25.3891C67.0272 10.4942 77.1829 -3.69931e-06 92.0778 -2.39715e-06C107.988 -1.00621e-06 119.498 12.8638 119.498 33.1751C119.498 61.6109 100.541 83.6148 73.4591 87L73.4591 70.751C88.0156 68.0428 98.1712 58.9027 98.1712 47.0545C95.463 48.07 92.4163 48.7471 88.6926 48.7471C76.5058 48.7471 67.0272 39.9455 67.0272 25.3891ZM5.3862e-06 25.3891C6.68835e-06 10.4942 10.1556 -9.55902e-06 25.0506 -8.25686e-06C40.9611 -6.86592e-06 52.4708 12.8638 52.4708 33.1751C52.4708 61.6109 33.5136 83.6148 6.4319 87L6.4319 70.751C20.9883 68.0428 31.4825 58.9027 31.4825 46.7159C28.7743 48.07 25.7276 48.7471 22.0039 48.7471C9.81712 48.7471 4.11363e-06 39.9455 5.3862e-06 25.3891Z" fill="white"/>
          </svg>
        </div>
      </blockquote>
      <p>
        Nunc tristique, est vitae sollicitudin iaculis, erat nibh vulputate ligula, quis ullamcorper felis turpis ut lorem. Duis vehicula accumsan iaculis. Suspendisse ultricies urna metus, ut porta tortor convallis vitae.
      </p>
      <h6>Video cards</h6>
      <div class="relative not-prose">
        <img class="w-full rounded-3xl" src="/images/blog-details-1/blog-detail-006.png" alt="blog-details">
        <a href="https://www.youtube.com/watch?v=nNjYd1Qh1Ws" class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer">
          <svg width="61" height="65" viewBox="0 0 61 65" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_d_2323_4694)">
              <path d="M35.5 10.1611C49.56 18.2787 56.59 22.3374 56.59 28.3477C56.59 34.3579 49.56 38.4166 35.5 46.5342C21.44 54.6517 14.41 58.7105 9.205 55.7054C4 52.7003 4 44.5827 4 28.3477C4 12.1126 4 3.99502 9.205 0.989912C14.41 -2.0152 21.44 2.04358 35.5 10.1611Z" fill="white"/>
            </g>
            <defs>
              <filter id="filter0_d_2323_4694" x="0" y="0" width="60.5898" height="64.6953" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="4"/>
                <feGaussianBlur stdDeviation="2"/>
                <feComposite in2="hardAlpha" operator="out"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2323_4694"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2323_4694" result="shape"/>
              </filter>
            </defs>
          </svg>
        </a>
      </div>
    `,
  },
  {
    id: 3,
    slug: "optimizing-workflow-reducing-physician-burnout",
    category: "Telemedicine",
    title: "Calculating the ROI of Telehealth: Metrics for Long-Term Success",
    author: "Samantha Chen",
    date: "October 15, 2024",
    mainImage: "/images/blog-details-1/blog-detail-001.png",
    content: `
      <p>
        This page demonstrates some basic elements and typography that you will use frequently within your blog. Explore the versatile and customizable elements available in our theme, designed to enhance your site's functionality and aesthetics. From buttons and icons to advanced layout options, each element is crafted to support and elevate your content.
      </p>
      <h1>H1 Heading</h1>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h2>H2 Heading</h2>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h3>H3 Heading</h3>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h4>H4 Heading</h4>
      <p>
        Donec tempor arcu quis ex gravida pellentesque. Quisque eros augue, placerat non tincidunt id, posuere et mauris. Mauris porta sollicitudin feugiat.
      </p>
      <h5>H5 Heading</h5>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h6>H6 Heading</h6>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h6>Image Example</h6>
      <p>
        Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nunc lacinia dapibus dui, at iaculis metus condimentum ac. Mauris nibh eros, tincidunt eu semper in, accumsan scelerisque dolor. Phasellus molestie suscipit ornare. Nulla dapibus interdum lacus, in ornare ex efficitur vel.
      </p>
      <img src="/images/blog-details-1/blog-detail-002.png" alt="blog-details">
      <span class="block text-center not-prose pt-4">
        Photo by <a href="#" class="text-primary">Galina Nelyubova</a> / <a href="#" class="text-primary">Unsplash</a>
      </span>
      <p>
        Integer sit amet justo tortor. Nullam eget metus in elit convallis mollis. Ut a arcu neque. Vestibulum consequat ut mi vel tincidunt. Donec tincidunt diam tellus, eget rutrum turpis accumsan a. In convallis eu tortor a euismod. Donec lobortis gravida viverra.
      </p>
      <h4>Gallery Example</h4>
      <div class="flex flex-col gap-6">
        <div class="flex flex-col md:flex-row gap-6 justify-center not-prose">
          <img class="w-full max-w-full md:w-1/2 md:max-w-none object-cover md:rounded-4xl" src="/images/blog-details-1/blog-detail-003.png" alt="blog-details">
          <img class="w-full max-w-full md:w-1/2 md:max-w-none object-cover md:rounded-4xl" src="/images/blog-details-1/blog-detail-004.png" alt="blog-details">
        </div>
        <img class="mt-0" src="/images/blog-details-1/blog-detail-005.png" alt="blog-details">
      </div>
      <p>
        Donec sed porta diam. Cras scelerisque, lorem consectetur consequat blandit, orci justo consectetur lacus, sed sodales nisi augue vel leo. Nullam non eleifend lacus, commodo pulvinar tortor. Vestibulum a sem et urna consectetur eleifend.
      </p>
      <h6>Unordered list</h6>
      <p>
        Donec tincidunt faucibus enim, non malesuada enim blandit vel. Nunc eu metus consequat, tempor magna sit amet, porttitor arcu. Nulla auctor odio tincidunt, tincidunt ipsum vitae, accumsan lectus.
      </p>
      <ul>
        <li>Felis ut ultricies lacinia.</li>
        <li>Mauris nec eros at ex luctus.</li>
        <li>Suspendisse fringilla.</li>
        <li>Lacinia porta vel eget erat.</li>
      </ul>
      <h6>Ordered list</h6>
      <p>
        Donec tincidunt faucibus enim, non malesuada enim blandit vel. Nunc eu metus consequat, tempor magna sit amet, porttitor arcu. Nulla auctor odio tincidunt, tincidunt ipsum vitae, accumsan lectus.
      </p>
      <ol>
        <li>Suspendisse fringilla.</li>
        <li>Mauris nec eros at ex luctus.</li>
        <li>Felis ut ultricies lacinia.</li>
        <li>Felis ut ultricies lacinia.</li>
      </ol>
      <h6>Blockquotes</h6>
      <p>
        Vivamus vulputate sapien vitae nisl tempus laoreet. Fusce non eros risus. Sed tristique ex tellus, id tempus turpis ultricies ac. In porttitor, sem in scelerisque convallis, massa quam facilisis mauris, vitae faucibus est arcu eget magna.
      </p>
      <blockquote class="relative not-prose bg-primary rounded-3xl p-6 md:p-9 lg:p-11 italic">
        <p class="m-0 pl-6 text-white font-bold text-base sm:text-lg md:text-xl lg:text-2xl leading-[1.4] border-l-4">
          Green building practices not only reduce environmental impact but also contribute to healthier living spaces. Green building practices not only reduce environmental impact but also contribute.
        </p>
        <div class="absolute right-7.5 -bottom-2">
          <svg width="100" height="62" viewBox="0 0 120 62" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path opacity="0.2" d="M67.0272 25.3891C67.0272 10.4942 77.1829 -3.69931e-06 92.0778 -2.39715e-06C107.988 -1.00621e-06 119.498 12.8638 119.498 33.1751C119.498 61.6109 100.541 83.6148 73.4591 87L73.4591 70.751C88.0156 68.0428 98.1712 58.9027 98.1712 47.0545C95.463 48.07 92.4163 48.7471 88.6926 48.7471C76.5058 48.7471 67.0272 39.9455 67.0272 25.3891ZM5.3862e-06 25.3891C6.68835e-06 10.4942 10.1556 -9.55902e-06 25.0506 -8.25686e-06C40.9611 -6.86592e-06 52.4708 12.8638 52.4708 33.1751C52.4708 61.6109 33.5136 83.6148 6.4319 87L6.4319 70.751C20.9883 68.0428 31.4825 58.9027 31.4825 46.7159C28.7743 48.07 25.7276 48.7471 22.0039 48.7471C9.81712 48.7471 4.11363e-06 39.9455 5.3862e-06 25.3891Z" fill="white"/>
          </svg>
        </div>
      </blockquote>
      <p>
        Nunc tristique, est vitae sollicitudin iaculis, erat nibh vulputate ligula, quis ullamcorper felis turpis ut lorem. Duis vehicula accumsan iaculis. Suspendisse ultricies urna metus, ut porta tortor convallis vitae.
      </p>
      <h6>Video cards</h6>
      <div class="relative not-prose">
        <img class="w-full rounded-3xl" src="/images/blog-details-1/blog-detail-006.png" alt="blog-details">
        <a href="https://www.youtube.com/watch?v=nNjYd1Qh1Ws" class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer">
          <svg width="61" height="65" viewBox="0 0 61 65" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_d_2323_4694)">
              <path d="M35.5 10.1611C49.56 18.2787 56.59 22.3374 56.59 28.3477C56.59 34.3579 49.56 38.4166 35.5 46.5342C21.44 54.6517 14.41 58.7105 9.205 55.7054C4 52.7003 4 44.5827 4 28.3477C4 12.1126 4 3.99502 9.205 0.989912C14.41 -2.0152 21.44 2.04358 35.5 10.1611Z" fill="white"/>
            </g>
            <defs>
              <filter id="filter0_d_2323_4694" x="0" y="0" width="60.5898" height="64.6953" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="4"/>
                <feGaussianBlur stdDeviation="2"/>
                <feComposite in2="hardAlpha" operator="out"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2323_4694"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2323_4694" result="shape"/>
              </filter>
            </defs>
          </svg>
        </a>
      </div>
    `,
  },
 {
    id: 4,
    slug: "future-of-health-expanding-remote-services",
    category: "Health Technology",
    title: "The Role of Predictive Modeling in Proactive Patient Care",
    author: "Dr. Marcus Bell",
    date: "October 10, 2024",
    mainImage: "/images/blog-details-1/blog-detail-001.png",
    content: `
      <p>
        This page demonstrates some basic elements and typography that you will use frequently within your blog. Explore the versatile and customizable elements available in our theme, designed to enhance your site's functionality and aesthetics. From buttons and icons to advanced layout options, each element is crafted to support and elevate your content.
      </p>
      <h1>H1 Heading</h1>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h2>H2 Heading</h2>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h3>H3 Heading</h3>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h4>H4 Heading</h4>
      <p>
        Donec tempor arcu quis ex gravida pellentesque. Quisque eros augue, placerat non tincidunt id, posuere et mauris. Mauris porta sollicitudin feugiat.
      </p>
      <h5>H5 Heading</h5>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h6>H6 Heading</h6>
      <p>
        Discover the Power of Our Theme's Elements. Unleash the full potential of your website with our versatile and customizable elements. Perfectly designed to enhance both functionality and aesthetics.
      </p>
      <h6>Image Example</h6>
      <p>
        Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nunc lacinia dapibus dui, at iaculis metus condimentum ac. Mauris nibh eros, tincidunt eu semper in, accumsan scelerisque dolor. Phasellus molestie suscipit ornare. Nulla dapibus interdum lacus, in ornare ex efficitur vel.
      </p>
      <img src="/images/blog-details-1/blog-detail-002.png" alt="blog-details">
      <span class="block text-center not-prose pt-4">
        Photo by <a href="#" class="text-primary">Galina Nelyubova</a> / <a href="#" class="text-primary">Unsplash</a>
      </span>
      <p>
        Integer sit amet justo tortor. Nullam eget metus in elit convallis mollis. Ut a arcu neque. Vestibulum consequat ut mi vel tincidunt. Donec tincidunt diam tellus, eget rutrum turpis accumsan a. In convallis eu tortor a euismod. Donec lobortis gravida viverra.
      </p>
      <h4>Gallery Example</h4>
      <div class="flex flex-col gap-6">
        <div class="flex flex-col md:flex-row gap-6 justify-center not-prose">
          <img class="w-full max-w-full md:w-1/2 md:max-w-none object-cover md:rounded-4xl" src="/images/blog-details-1/blog-detail-003.png" alt="blog-details">
          <img class="w-full max-w-full md:w-1/2 md:max-w-none object-cover md:rounded-4xl" src="/images/blog-details-1/blog-detail-004.png" alt="blog-details">
        </div>
        <img class="mt-0" src="/images/blog-details-1/blog-detail-005.png" alt="blog-details">
      </div>
      <p>
        Donec sed porta diam. Cras scelerisque, lorem consectetur consequat blandit, orci justo consectetur lacus, sed sodales nisi augue vel leo. Nullam non eleifend lacus, commodo pulvinar tortor. Vestibulum a sem et urna consectetur eleifend.
      </p>
      <h6>Unordered list</h6>
      <p>
        Donec tincidunt faucibus enim, non malesuada enim blandit vel. Nunc eu metus consequat, tempor magna sit amet, porttitor arcu. Nulla auctor odio tincidunt, tincidunt ipsum vitae, accumsan lectus.
      </p>
      <ul>
        <li>Felis ut ultricies lacinia.</li>
        <li>Mauris nec eros at ex luctus.</li>
        <li>Suspendisse fringilla.</li>
        <li>Lacinia porta vel eget erat.</li>
      </ul>
      <h6>Ordered list</h6>
      <p>
        Donec tincidunt faucibus enim, non malesuada enim blandit vel. Nunc eu metus consequat, tempor magna sit amet, porttitor arcu. Nulla auctor odio tincidunt, tincidunt ipsum vitae, accumsan lectus.
      </p>
      <ol>
        <li>Suspendisse fringilla.</li>
        <li>Mauris nec eros at ex luctus.</li>
        <li>Felis ut ultricies lacinia.</li>
        <li>Felis ut ultricies lacinia.</li>
      </ol>
      <h6>Blockquotes</h6>
      <p>
        Vivamus vulputate sapien vitae nisl tempus laoreet. Fusce non eros risus. Sed tristique ex tellus, id tempus turpis ultricies ac. In porttitor, sem in scelerisque convallis, massa quam facilisis mauris, vitae faucibus est arcu eget magna.
      </p>
      <blockquote class="relative not-prose bg-primary rounded-3xl p-6 md:p-9 lg:p-11 italic">
        <p class="m-0 pl-6 text-white font-bold text-base sm:text-lg md:text-xl lg:text-2xl leading-[1.4] border-l-4">
          Green building practices not only reduce environmental impact but also contribute to healthier living spaces. Green building practices not only reduce environmental impact but also contribute.
        </p>
        <div class="absolute right-7.5 -bottom-2">
          <svg width="100" height="62" viewBox="0 0 120 62" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path opacity="0.2" d="M67.0272 25.3891C67.0272 10.4942 77.1829 -3.69931e-06 92.0778 -2.39715e-06C107.988 -1.00621e-06 119.498 12.8638 119.498 33.1751C119.498 61.6109 100.541 83.6148 73.4591 87L73.4591 70.751C88.0156 68.0428 98.1712 58.9027 98.1712 47.0545C95.463 48.07 92.4163 48.7471 88.6926 48.7471C76.5058 48.7471 67.0272 39.9455 67.0272 25.3891ZM5.3862e-06 25.3891C6.68835e-06 10.4942 10.1556 -9.55902e-06 25.0506 -8.25686e-06C40.9611 -6.86592e-06 52.4708 12.8638 52.4708 33.1751C52.4708 61.6109 33.5136 83.6148 6.4319 87L6.4319 70.751C20.9883 68.0428 31.4825 58.9027 31.4825 46.7159C28.7743 48.07 25.7276 48.7471 22.0039 48.7471C9.81712 48.7471 4.11363e-06 39.9455 5.3862e-06 25.3891Z" fill="white"/>
          </svg>
        </div>
      </blockquote>
      <p>
        Nunc tristique, est vitae sollicitudin iaculis, erat nibh vulputate ligula, quis ullamcorper felis turpis ut lorem. Duis vehicula accumsan iaculis. Suspendisse ultricies urna metus, ut porta tortor convallis vitae.
      </p>
      <h6>Video cards</h6>
      <div class="relative not-prose">
        <img class="w-full rounded-3xl" src="/images/blog-details-1/blog-detail-006.png" alt="blog-details">
        <a href="https://www.youtube.com/watch?v=nNjYd1Qh1Ws" class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer">
          <svg width="61" height="65" viewBox="0 0 61 65" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g filter="url(#filter0_d_2323_4694)">
              <path d="M35.5 10.1611C49.56 18.2787 56.59 22.3374 56.59 28.3477C56.59 34.3579 49.56 38.4166 35.5 46.5342C21.44 54.6517 14.41 58.7105 9.205 55.7054C4 52.7003 4 44.5827 4 28.3477C4 12.1126 4 3.99502 9.205 0.989912C14.41 -2.0152 21.44 2.04358 35.5 10.1611Z" fill="white"/>
            </g>
            <defs>
              <filter id="filter0_d_2323_4694" x="0" y="0" width="60.5898" height="64.6953" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                <feOffset dy="4"/>
                <feGaussianBlur stdDeviation="2"/>
                <feComposite in2="hardAlpha" operator="out"/>
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_2323_4694"/>
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_2323_4694" result="shape"/>
              </filter>
            </defs>
          </svg>
        </a>
      </div>
    `,
  },
];
