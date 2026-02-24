import { doctors } from "@/data/doctorsData";
import DoctorCard from "./DoctorCard";

const DoctorsList = () => {
  return (
    <section className="border-t border-card-border section-spacing" data-sttr-wrapper>
      <div className="container">
        <div className="text-center font-bold leading-[1.2]" data-sttr-card>
          <h2>Our Top Doctors</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-7.5 pt-10 md:pt-15 lg:pt-20">
          {doctors.map((doctor) => (
            <div key={doctor.id} data-sttr-card>
              <DoctorCard doctor={doctor} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorsList;
