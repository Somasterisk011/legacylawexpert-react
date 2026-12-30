import waveLight from "../assets/images/theme/wave-light.svg";
import waveDark from "../assets/images/theme/wave-dark.svg";

type Props = {
  headTitle: string;
  headDesc: string;
};

const HeaderPage = ({ headTitle, headDesc }: Props) => {
  return (
    <section className="relative isolate lg:h-[80vh] md:h-[60vh] h-[40vh] z-5">
      {/* Background Image */}
      {/* <img
        src={BlogHeaderImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      /> */}

      <div className="absolute inset-0 bg-linear-to-b from-black/10 via-black/60 to-black/80 -top-20" />
      {/* Content */}
      <div className="relative z-20 container mx-auto flex lg:min-h-105 md:min-h-85 min-h-65 flex-col items-center justify-center px-6 text-center">
        <div className="group relative ">
          <h1 className="lg:text-5xl md:text-2xl text-xl font-black uppercase md:tracking-[15px] tracking-[9px] text-white">
            {headTitle}
          </h1>

          <h1
            className="
            absolute inset-0
            -translate-x-2
            lg:text-5xl md:text-2xl text-xl
            font-black
            uppercase
            md:tracking-[15px] tracking-[9px]
            text-white/40
            opacity-0
            pointer-events-none
            group-hover:animate-fries
            z-100
            "
          >
            {headTitle}
          </h1>
        </div>

        <p className="md:mt-5 mt-2 max-w-2xl text-gray-300 lg:text-lg/relaxed md:text-lg/normal text-sm/normal ">
          {headDesc}
        </p>
      </div>

      {/* Light Theme */}
      <img
        src={waveLight}
        alt=""
        className="absolute md:bottom-0 z-10 -bottom-2 left-0 w-full block dark:hidden"
      />

      {/* Dark Theme */}
      <img
        src={waveDark}
        alt=""
        className="absolute md:bottom-0 z-10 -bottom-2 left-0 hidden w-full dark:block"
      />
    </section>
  );
};

export default HeaderPage;
