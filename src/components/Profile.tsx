import { useState } from "react";
import { FaCamera } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import Tabs from "./Tabs";

const Profile = () => {
  const [bannerUrl, setBannerUrl] = useState("https://placehold.co/1500x400");

  const [profileUrl, setProfileUrl] = useState("https://placehold.co/100x100");

  // handleBannerChange

  const handleBannerChange = (event: any) => {
    const file = event.target.files[0];
    if (file) {
      setBannerUrl(URL.createObjectURL(file));
    }
  };

  // handleProfileChange

  const handleProfileChange = (event: any) => {
    const file = event.target.files[0];
    if (file) {
      setProfileUrl(URL.createObjectURL(file));
    }
  };

  return (
    <div className="relative w-[94.70%] ml-[5rem]">
      <div className="relative">
        <img
          src={bannerUrl}
          alt="Banner Image"
          className="w-full h-60 object-cover"
        />

        <button className="absolute top-2 right-2 bg-gray-800 p-2 rounded-full hover:bg-gray-600">
          <label htmlFor="banner-upload" className="cursor-pointer">
            <FaCamera size={24} className="text-white" />
          </label>
          <input
            type="file"
            id="banner-upload"
            accept="image/*"
            onChange={handleBannerChange}
            className="hidden"
          />
        </button>
      </div>

      {/* Channel Logo */}

      <div className="flex items-center ml-4 mt-[2rem]">
        <img
          src={profileUrl}
          alt="Channel Logo"
          className="w-40 h-40  object-cover rounded-full border-4 border-white relative"
        />

        <button className="absolute  ml-[3.6rem] mt-[8rem] bg-gray-800 text-white p-2 rounded-full hover:bg-gray-600">
          <label htmlFor="profile-upload" className="cursor-pointer">
            <FaCamera size={24} />
          </label>
          <input
            id="profile-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleProfileChange}
          />
        </button>

        {/*channel Description  */}
        <div className="ml-4 mt-4">
          <h1 className="text-2xl font-bold ml-[1rem] flex items-center gap-1">
            Shayan Shah <MdVerified size={18} className="text-blue-500" />
          </h1>
          <p className="ml-[1rem]">3k Followers</p>

          <p className="mt-2 ml-[1rem]">
            This is a short description of Your Profile. It gives an overview of
            the content and what viewers can expect.
          </p>
          <button className="ml-[1rem] mt-4 bg-blue-600 text-white py-2 px-5 rounded hover:bg-blue-500">
            Follow
          </button>
        </div>
      </div>
      <Tabs />
    </div>
  );
  np;
};

export default Profile;
