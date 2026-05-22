import { homeBenefitsData } from "../assets";

const HomeBenefits = () => {
  return (
    <section className="grid grid-cols-2 md:grid-cols-4 gap-8 my-12">
      {homeBenefitsData.map((benefit, index) => {
        return (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center justify-start text-center gap-4 bg-app-orange/10 rounded-xl p-6"
          >
            <div className="rounded-md bg-app-orange/30 p-2">
              <benefit.icon className="size-4 shrink-0" />
            </div>
            <div className="flex flex-col items-start justify-center gap-1">
              <p className="text-lg font-medium">{benefit.title}</p>
              <p className="text-gray-500 text-sm hidden md:block">
                {benefit.description}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default HomeBenefits;
