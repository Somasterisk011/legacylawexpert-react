import NewsLetter from "./NewsLetter";

const AddressMap = () => {
  return (
    <div className="flex flex-col-reverse md:flex-row-reverse relative z-10">
      <iframe
        title="Legacy Law Expert Office location map"
        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7486.413378767986!2d85.834495!3d20.250261!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a19a73b957245af%3A0x886aae0f6f433e0d!2sBarik%20Sahi%2C%20Old%20Town%2C%20Bhubaneswar%2C%20Odisha%20751002!5e0!3m2!1sen!2sin!4v1785605307685!5m2!1sen!2sin"
        loading="lazy"
        className="w-full md:w-1/2"
      ></iframe>
      <NewsLetter />
    </div>
  );
};

export default AddressMap;
