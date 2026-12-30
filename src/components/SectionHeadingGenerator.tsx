type Props = {
  heading: string;
  shadowCount: string;
  color: string;
  darkColor: string;
};
const SectionHeadingGenerator = ({
  heading,
  shadowCount,
  color,
  darkColor,
}: Props) => {
  return (
    <div>
      <h1
        className={`lg:text-2xl md:text-xl text-lg font-bold text-black dark:text-white bg-${color} dark:bg-${darkColor} tracking-tight text-center lg:pt-20 md:pt-15 pt-10 shadow-inset shadow-${shadowCount} shadow-gray-800`}
      >
        <span className="text-(--primary) relative before:content-[''] before:w-4.5 before:h-0.5 before:absolute before:bg-(--primary) before:-bottom-0.5">
          {heading[0]}
        </span>
        {heading.slice(1)}
      </h1>
    </div>
  );
};

export default SectionHeadingGenerator;
