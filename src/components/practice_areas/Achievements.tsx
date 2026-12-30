import AnimatedNumber from "../AnimatedNumber";

interface AchievementsProps {
  id: number;
  title: string;
  count: number;
}

const Achievements = () => {
  const achievements: AchievementsProps[] = [
    {
      id: 1,
      title: "Combined Legal Expertise",
      count: 9.5,
    },
    {
      id: 2,
      title: "Cases Successfully Handled",
      count: 126,
    },
    {
      id: 3,
      title: "Clients Positive Feedback",
      count: 340,
    },
    {
      id: 4,
      title: "Clients Served Across India",
      count: 384,
    },
  ];
  return (
    <div className="achievements md:px-12 md:py-4 px-6 py-2 grid grid-cols-2 md:grid-cols-4 md:my-20 my-10 place-items-center md:gap-0 gap-10">
      {achievements.map((achievement) => (
        <div
          className="achievement md:space-y-10 space-y-5 px-2 md:px-0 text-center relative md:w-62.5 w-32.5 font-normal z-10 after:content-[''] after:absolute md:after:-top-35 after:left-0 after:-top-15 
                md:after:w-62.5 md:after:h-62.5 after:h-32.5 after:w-32.5
                after:bg-[url('../../../public/images/award_bg2.webp')] 
                after:bg-no-repeat after:bg-center after:bg-size-[100%] 
                after:-z-10"
          key={achievement.id}
        >
          <h3 className="lg:text-3xl md:text-2xl sm:text-xl text-lg font-extrabold font[--font-head] text-stat-gradient">
            <AnimatedNumber end={achievement.count} />+
          </h3>
          <p className="md:text-sm text-xs md:font-bold font-semibold text-black">
            {achievement.title}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Achievements;
