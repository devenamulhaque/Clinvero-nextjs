import React from 'react'
 
type SectionBannerProps  = {
    title: string;
    excerpt?: string;
}
const SectionBanner: React.FC<SectionBannerProps> = ({
    title,
    excerpt,
}) => {
  return (
    <section>
        <div className="container">
            <div className="bg-primary/5 py-14 md:py-16 px-5">
                <div className="max-w-md mx-auto text-center">
                    <h2 className="font-bold text-3xl leading-snug md:text-4xl md:leading-snug">
                        {title}
                    </h2>
                    <p className="mt-2 md:mt-3">
                        {excerpt}
                    </p>
                    <div className="flex items-center justify-center gap-2 mt-5">
                        <span className="w-9 h-1 bg-primary rounded-[100px]"></span>
                        <span className="w-3 h-1 bg-primary rounded-[100px]"></span>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default SectionBanner
