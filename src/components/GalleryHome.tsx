const GalleryHome = () => {
  return (
    <div className="py-10 px-10 bg-white dark:bg-gray-950">
      <div className="gallery-container px-5 max-h-45 overflow-hidden flex gap-2">
        <div className="flex gap-2">
          <img
            src="https://images.unsplash.com/photo-1784139023935-553b92895341?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="object-contain w-fit h-40 rounded-md border border-amber-500 hover:scale-105 hover:z-10"
          />
          <img
            src="https://images.unsplash.com/photo-1788359658152-883b952951e7?q=80&w=1485&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="object-contain w-fit h-40 rounded-md border border-amber-500 hover:scale-105 hover:z-10"
          />
          <img
            src="https://media.istockphoto.com/id/1404838925/photo/portrait-of-attractive-caucasian-woman-with-candlestick-in-the-dark-vintage-elegant-interior.jpg?s=2048x2048&w=is&k=20&c=dMShI-YBUaxbniKSdw-pCSiM5haLYpethzZU7NcADFQ="
            alt=""
            className="object-contain w-fit h-40 rounded-md border border-amber-500 hover:scale-105 hover:z-10"
          />
          <img
            src="https://plus.unsplash.com/premium_photo-1732835069828-082dfcdd168c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="object-contain w-fit h-40 rounded-md border border-amber-500 hover:scale-105 hover:z-10"
          />
          <img
            src="https://images.unsplash.com/photo-1788092795123-acf12ac93560?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="object-contain w-fit h-40 rounded-md border border-amber-500 hover:scale-105 hover:z-10"
          />
          <img
            src="https://plus.unsplash.com/premium_photo-1787127973705-5cdd87f49a78?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="object-contain w-fit h-40 rounded-md border border-amber-500 hover:scale-105 hover:z-10"
          />
          <img
            src="https://images.unsplash.com/photo-1787724363729-da8317c0b09b?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="object-contain w-fit h-40 rounded-md border border-amber-500 hover:scale-105 hover:z-10"
          />
        </div>
        <div className="h-40 p-4 shadow shadow-gray-400 w-fit border border-gray-300 rounded-md grid place-items-center">
          <a href="" className="text-xs text-(--primary) hover:underline">
            See Our Full Gallary
          </a>
        </div>
      </div>
    </div>
  );
};

export default GalleryHome;
