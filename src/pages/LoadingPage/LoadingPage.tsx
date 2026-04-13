import "./LoadingPage.css";
import RightArrow from "../../assets/right-arrow.svg?react";
import LocationIcon from "../../assets/location-icon.svg?react";
import ShareIcon from "../../assets/share-icon.svg?react";

export default function LoadingPage() {
  return (
    <>
      {/* general container */}
      <div className="min-h-screen flex flex-col items-center justify-center font-family-body">

        {/* main title */}
        <div className="flex flex-col items-center justify-center mb-2.5">
          <span className="text-white text-5xl lg:text-7xl text-center mb-2.5">
            The curated
          </span>
          <span className="text-primary-lighter text-5xl lg:text-7xl mb-3.5">Bistro</span>
        </div>

        {/* description */}
        <p className="text-gray-300 max-w-3xs text-center text-sm lg:text-base lg:max-w-sm">
          Where tradition meets the electric pulse of the modern plate
        </p>

        {/* button */}
        <button className="text-white text-lg lg:text-xl bg-primary-light px-6 py-3 lg:px-8 lg:py-4 rounded-full mt-8 flex items-center hover:bg-primary transition-colors duration-300 cursor-pointer hover:shadow-lg hover:bg-primary-light/90">
          Enter the experience
          <RightArrow className="ml-2 w-4 h-4 stroke-white fill-white" />
        </button>
      </div>

      <footer className="fixed bottom-0 right-0 left-0 py-4 px-4">
        <div className="flex items-center justify-between">
          <div className="min-w-15 flex items-center space-x-4">
            <span className="text-sm text-gray-300">Guatemala city zone 2</span>
            <span className="hidden sm:inline text-white">|</span>
            <span className="hidden sm:inline text-sm text-gray-300">Open until 10:00 PM</span>
          </div>
          <div className="min-w-15 flex justify-between">
            <LocationIcon className="inline-block w-5 h-5 mr-2 fill-gray-300" />
            <ShareIcon className="inline-block w-5 h-5 stroke-gray-300 stroke-2 mr-2" />
          </div>
        </div>
      </footer>
    </>
  );
}