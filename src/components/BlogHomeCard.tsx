type Props = {
  title: string;
  desc: string;
  link: string;
  image: string;
  batch: string;
};
const BlogHomeCard = ({ title, desc, link, image, batch }: Props) => {
  return (
    <div className="p-4 lg:mb-20 mb-5 flex flex-col lg:w-80 lg:h-120 w-70 h-90 bg-white dark:bg-black border border-gray-200 dark:shadow-slate-600 shadow-lg rounded-md lg:space-y-5 space-y-3 group">
      <div className="card-head w-full h-1/2 overflow-hidden relative z-9">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:saturate-105"
        />
        {/* Shine Effect */}
        <span
          className="
      pointer-events-none
      absolute
      top-0
      left-[-120%]
      h-full
      w-[55%]
      skew-x-[-25deg]
      bg-linear-to-r
      from-transparent
      via-white/60
      to-transparent
      transition-all
      duration-700
      ease-[cubic-bezier(.22,.61,.36,1)]
      group-hover:left-[130%]
    "
        />
        <span className="batch absolute z-20 left-0 top-2 px-4 py-0.5 lg:text-sm text-xs tracking-wider bg-amber-300 text-gray-800 shadow-sm">
          {batch}
        </span>
      </div>
      <div className="card-body w-full">
        <h2 className="lg:text-xl/snug text-base/normal font-bold mb-2 line-clamp-2 group-hover:text-on-hover duration-700">
          {title}
        </h2>
        <p className="lg:text-sm text-xs text-gray-400 lg:line-clamp-4 line-clamp-3">
          {desc}
        </p>
      </div>
      <div className="btn-wrapper relative z-10 bg-(--primary)/40 before:content-[''] before:w-0 before:h-full before:absolute before:top-0 before:left-0 before:bg-(--primary) before:-z-1 hover:before:w-full before:duration-500 transition-width">
        <a
          href={link}
          aria-label="Learn More from this Article"
          className="w-full grid place-items-center z-10 relative group transition-opacity duration-300 h-full py-3 lg:py-4"
        >
          <span className="absolute group-hover:opacity-0">Show</span>
          <span className="opacity-0 absolute group-hover:opacity-100 transform -translate-x-25 group-hover:translate-0 duration-300">
            More For This Article
          </span>
        </a>
      </div>
    </div>
  );
};

export default BlogHomeCard;
