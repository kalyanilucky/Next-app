
"use client";
import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");
  const [activeButton, setActiveButton] = useState("brochure");

  const allImages = [
    "/image1.jpg",
    "/image2.jpg",
    "/image3.jpg",
    "/image4.jpg",
    "/image5.jpg",
    "/image6.jpg",
  ];

  const leftItems = [
    "Structure",
    "Painting",
    "Flooring",
    "Electrical and Communication",
    "Fire Safety",
    "Power Backup",
    "Security",
  ];

  const rightItems = [
    "Doors and Windows",
    "LPG",
    "Toilets",
    "WTP",
    "STP",
    "Kitchen",
    "Lifts",
  ];

  const Card = ({ title }: any) => (
    <div
      className="bg-[#FFFFFF] !bg-white border border-gray-300 rounded-sm 
             flex justify-between items-center 
             px-4 py-3 mb-[6px] shadow-sm w-full"
    >
      <span className="font-serif text-[20px] tracking-wide">
        {title}
      </span>
      <div className="w-7 h-7 flex items-center justify-center 
                    border border-gray-700 rounded-full">
        <span className="text-xl font-bold">+</span>
      </div>
    </div>
  );

  return (<>
    <div className="max-w-[1290px] mx-auto w-full">
      <div className="mt-[90px] mb-[10px] flex justify-center">
        <video
          src="/muppa_landscape_video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="rounded-lg shadow-lg w-[1400px] h-[500px] object-cover"
        />
      </div>
      <div className="flex flex-col gap-[10px]">
        <div className="flex flex-col gap-[10px]">
          <div className="w-full bg-gray-50 py-16 px-5 md:px-10 flex justify-center">
            <div className=" w-full grid grid-cols-2 gap-[20px] items-start">

              {/* LEFT BOX */}
              <div className="bg-[#bec1c4] p-6 md:p-10 rounded-lg 
                      grid grid-cols-2 gap-[6px] border 
                      h-auto min-h-[300px] w-full">
                <div className="flex items-center space-x-4">
                  <img src="home.jpg" alt="icon" className="w-10 h-10 md:w-12 md:h-12" />
                  <span className="text-base md:text-lg font-semibold">
                    2, 2.5, & 3BHK Homes
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <img src="/range.jpg" alt="icon" className="w-10 h-10 md:w-12 md:h-12" />
                  <span className="text-base md:text-lg font-semibold">
                    Ranging from 1010 sqft. to 1725 sqft.
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <img src="/units.jpg" alt="icon" className="w-10 h-10 md:w-12 md:h-12" />
                  <span className="text-base md:text-lg font-semibold">
                    1054 Units
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <img src="/acres.jpg" alt="icon" className="w-10 h-10 md:w-12 md:h-12" />
                  <span className="text-base md:text-lg font-semibold">
                    8.33 Acres
                  </span>
                </div>
              </div>

              {/* RIGHT BOX (TABS + CONTENT) */}
              <div className="w-full">
                <div className="grid grid-cols-3 text-center 
                text-sm md:text-lg font-semibold border 
                rounded-md overflow-hidden">

                  <button
                    onClick={() => setActiveTab("overview")}
                    className={`py-3 md:py-4 h-[50px] ${activeTab === "overview"
                      ? "bg-[#06204A] text-[white] !text-white"
                      : "bg-gray-200 text-gray-700"
                      }`}
                  >
                    Overview
                  </button>

                  <button
                    onClick={() => setActiveTab("amenities")}
                    className={`py-3 md:py-4 ${activeTab === "amenities"
                      ? "bg-[#06204A] text-[white] !text-white"
                      : "bg-gray-200 text-gray-700"
                      }`}
                  >
                    Amenities
                  </button>

                  <button
                    onClick={() => setActiveTab("marvels")}
                    className={`py-3 md:py-4 ${activeTab === "marvels"
                      ? "bg-[#06204A] text-[white] !text-white"
                      : "bg-gray-200 text-gray-700"
                      }`}
                  >
                    7 Marvels
                  </button>
                </div>


                {/* AUTO HEIGHT CONTENT */}
                <div className="mt-6 text-gray-700 text-sm md:text-base leading-relaxed">
                  {activeTab === "overview" && (
                    <p>
                      Nestled in the serene locale of Tellapur, Muppa Melody beckons with its promise of tranquility and modern living. Offering 1054 new flats for sale in Hyderabad, featuring 2, 2.5, and 3 BHK flats spread across 7 blocks with 17 floors each, this residential marvel is set on 8.33 acres. As one of the top builders in Hyderabad, Muppa Projects ensures every flat or apartment at Muppa Melody embodies modern elegance and convenience. Beyond its sprawling acres and towering structures lies a community where every corner resonates with harmony and warmth. Discover the best apartments for sale in Tellapur at Muppa Melody, where comfort, style, and a harmonious lifestyle await amidst lush surroundings and exceptional amenities.
                    </p>
                  )}

                  {activeTab === "amenities" && (
                    <p>
                      Muppa Melody offers a premium collection of modern amenities thoughtfully designed to elevate everyday living. The project features a grand clubhouse equipped with a fully functional gym, indoor games, a multipurpose hall, and dedicated yoga and meditation spaces—ensuring leisure and wellness for all age groups. Residents can enjoy the expansive swimming pool with a relaxing deck area, beautifully landscaped gardens, and walking paths that create a serene living environment. Outdoor sports facilities such as the basketball court, badminton court, and well-planned children’s play areas add to the vibrant lifestyle within the community.
                    </p>
                  )}

                  {activeTab === "marvels" && (
                    <ul className="list-disc ml-6 mt-4 space-y-2">
                      <li>Grand Clubhouse with Multipurpose Hall</li>
                      <li>Gymnasium & Yoga Studio</li>
                      <li>Swimming Pool with Deck</li>
                      <li>Indoor Games</li>
                      <li>Landscaped Gardens & Trails</li>
                      <li>Children’s Play Area</li>
                      <li>Basketball & Badminton Court</li>
                    </ul>
                  )}
                </div>

                {/* BUTTONS */}
                <div className="flex flex-col sm:flex-row sm:space-x-10 gap-6 mt-10 grid grid-cols-2 gap-[10px] h-[40px]">
                  <button
                    onClick={() => setActiveButton("brochure")}
                    className={`
      px-6 py-3 md:px-10 md:py-4 text-base md:text-lg font-semibold rounded-md w-full sm:w-[200px]
      ${activeButton === "brochure"
                        ? "bg-[#06204A] text-[white]"
                        : "bg-gray-200 text-[#06204A]"} 
    `}
                  >
                    Download Brochure
                  </button>

                  {/* Floor Plans Button */}
                  <button
                    onClick={() => setActiveButton("plans")}
                    className={`
      px-6 py-3 md:px-10 md:py-4 text-base md:text-lg font-semibold rounded-md w-full sm:w-[200px]
      ${activeButton === "plans"
                        ? "bg-[#06204A] text-[white]"
                        : "border-2 border-[#06204A] text-[#06204A]"} 
    `}
                  >
                    Floor Plans
                  </button>

                </div>

              </div>
            </div>
          </div>
        </div>

        <section className="w-full bg-[#071d49] text-white py-16 px-8 gap-[20px]">
          <div className="max-w-7xl mx-auto grid grid-cols-2 gap-[6px]">
            <div className="space-y-10  ml-[7px] text-[white]">
              <h2 className="text-3xl font-semibold tracking-wide">
                LOCATED IN HYDERABAD’S <br /> FUTURISTIC RESIDENTIAL HUB
              </h2>
              <div className="grid grid-cols-2 gap-[6px]">
                <div>
                  <h3 className="font-semibold text-lg mb-3">ESTABLISHED TECH-HUB</h3>
                  <hr className="border-[#ff0000] w-[270px]" />
                  <ul className="space-y-2 text-sm text-gray-300 leading-relaxed">
                    <li>Wipro Campus, Microsoft Campus and Infosys Campus</li>
                    <li>Capgemini, TCS, Wave rock and CA Technologies</li>
                    <li>Amazon and Franklin Templeton</li>
                    <li>Honeywell and several others</li>
                    <li>ICICI Bank Towers</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-3">EDUCATIONAL INSTITUTIONS</h3>
                  <hr className="border-[#ff0000] w-[270px]" />
                  <ul className="space-y-2 text-sm text-gray-300 leading-relaxed">
                    <li> Open Minds – A Birla School – 3.7 Km</li>
                    <li> Manthan International School – 4.1 Km</li>
                    <li>Samashti International School – 5.4 Km</li>
                    <li>University of Hyderabad – 6.3 Km</li>
                    <li>Sridevi Women's Engineering College – 6.8 Km</li>
                    <li>Sancta Maria International School – 8.3 Km</li>
                    <li>The Gaudium School – 9 Km</li>
                    <li>Institute of Life Sciences – 13 Km</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-3">HEALTH AND HOSPITALITY</h3>
                  <hr className="border-[#ff0000] w-[270px]" />
                  <ul className="space-y-2 text-sm text-gray-300 leading-relaxed">
                    <li>Citizens Multispeciality Hospital – 6.8 Km</li>
                    <li>Lemon Tree Hotel – 7.4 Km</li>
                    <li>Sheraton Hyderabad Hotel – 8.3 Km</li>
                    <li>Continental Multispeciality Hospitals – 8.5 Km</li>
                    <li>Hyatt Hyderabad Hotel – 9.5 Km</li>
                    <li>Holiday Inn Express & Suites – 16 Km</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-3">CONNECTIVITY</h3>
                  <hr className="border-[#ff0000] w-[270px]" />
                  <ul className="space-y-2 text-sm text-gray-300 leading-relaxed">
                    <li> Lingampalli MMTS and Railway Station – 8.3 Km</li>
                    <li> Gachibowli junction – 12 Km</li>
                    <li> Airport via ORR – 35.5 Km</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="flex justify-center mt-[20px] mb-[20px] ml-[5px] mr-[5px]">
              <img
                src="/map.jpg"
                alt="Location Map"
                className="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </section>
      </div>
      <div className="w-full bg-[#D4F3FF] px-[12px] py-10 flex justify-center">
        <div className="w-[500px] max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6 pt-[40px] pb-[30px] pr-[30px]">
          <div>
            {leftItems.map((item, index) => (
              <Card key={index} title={item} />
            ))}
          </div>
        </div>
        <div className="w-[500px] max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6 pt-[40px] pb-[30px]">
          <div>
            {rightItems.map((item, index) => (
              <Card key={index} title={item} />
            ))}
          </div>
        </div>
      </div>
      <div>
        <section className="w-full bg-white py-12 pr-[30px]">
          <h2 className="text-4xl font-serif text-center mb-10 tracking-wide">
            PROJECT GALLERY
          </h2>
          <div className="max-w-6xl mx-auto px-3 md:px-[12px]">
            <div className="grid grid-cols-3 gap-[6px]">
              {allImages.map((src, index) => (
                <div
                  key={index}
                  className="relative w-[410px] h-[200px] md:h-[240px] border border-gray-300"
                >
                  <Image
                    src={src}
                    alt={`Gallery Image ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
      <div className="mt-[90px] mb-[10px] flex justify-center">
        <video
          src="/muppa_landscape_video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="rounded-lg shadow-lg w-[1400px] h-[500px] object-cover"
        />
      </div>
      <div>
        <section className="w-full bg-[#e5e8ed] py-16 px-4">
          <h2 className="text-center text-4xl font-serif tracking-wide mb-4">
            TESTIMONIALS
          </h2>
          <p className="max-w-3xl mx-auto text-center text-gray-600 leading-relaxed mb-12 pr-[200px] pl-[200px]">
            Discover what makes our community special by hearing directly from those who live here.
            Our residents have found their dream homes, their stories reflect the quality of life
            and the peace of mind that come with living in a place designed for comfort and convenience.
            Explore Muppa projects today.
          </p>
          <div className="max-w-6xl mx-auto grid grid-cols-2 gap-10 w-[800px] gap-[20px]">
            <div className="bg-white shadow-sm p-10 rounded-md">
              <div className="border border-gray-400 p-8 text-center rounded-md">
                <p className="text-4xl text-gray-700 mb-4">❝</p>
                <p className="text-gray-700 text-[15px] leading-relaxed mb-4">
                  "Thrilled with my flat at Muppa Melody! Impeccable attention to
                  detail, exceeded expectations. Smooth buying process, incredibly
                  helpful team. Couldn't be happier."
                </p>
                <p className="font-semibold tracking-wide text-gray-800">
                  KANGANA SHARMA
                </p>
              </div>
            </div>
            <div className="bg-white shadow-sm p-10 rounded-md">
              <div className="border border-gray-400 p-8 text-center rounded-md">
                <p className="text-4xl text-gray-700 mb-4">❝</p>
                <p className="text-gray-700 text-[15px] leading-relaxed mb-4">
                  "Absolutely delighted with my purchase at Muppa Melody! Outstanding
                  quality, spacious rooms, modern facilities. Feels like home. Grateful
                  for excellent service from the Muppa team."
                </p>
                <p className="font-semibold tracking-wide text-gray-800">
                  RAM RAVURI
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div> <section className="w-full bg-[#8b94a8] py-16 px-4 h-[600px]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-4xl font-serif tracking-wide text-white mb-10 pt-[70px]">
            Fill The Details To Get The Detailed Brochure
          </h2>
          <form className="pl-[200px] pr-[200px] flex flex-col gap-[10px]">
            <input
              type="text"
              placeholder="Name"
              className="w-full p-3 rounded-md bg-white border border-gray-300 text-gray-700 focus:outline-none h-[40px] "
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 rounded-md bg-white border border-gray-300 text-gray-700 focus:outline-none h-[40px]"
            />
            <div className="w-full flex items-center gap-3">
              <div className="flex items-center bg-white border border-gray-300 rounded-md px-3 py-3 w-full h-[40px]">
                <input
                  type="tel"
                  placeholder="Phone"
                  className="w-full outline-none h-[40px]"
                />
              </div>
            </div>
            <button
              type="button"
              className="w-[200px] bg-gray-300 text-gray-700 py-2 rounded-md font-semibold h-[40px]"
            >
              SEND OTP
            </button>
            <input
              type="text"
              placeholder="Enter OTP"
              className="w-full p-3 rounded-md bg-white border border-gray-300 text-gray-700 focus:outline-none h-[40px]"
            />
            <div className="mt-3">
              <p className="text-white font-semibold mb-1">
                Disclaimer: <span className="text-red-500">*</span>
              </p>

              <div className="flex items-start gap-2">
                <input type="checkbox" className="mt-1" />
                <p className="text-sm text-white leading-relaxed">
                  I authorize Muppa Projects India Pvt Ltd and its representatives
                  to Call, SMS, Email, or WhatsApp me about its services and offers.
                  This consent overrides any registration for DND / NDNC.
                </p>
              </div>
            </div>
            <button
              type="submit"
              className="w-[200px] bg-gray-300 text-gray-800 py-2 rounded-md font-semibold h-[40px]"
            >
              SUBMIT
            </button>

          </form>
        </div>
      </section>
      </div>
      <div>
        <section className="w-full bg-[#f4f3ef] py-16 px-6 h-[600px]">
          <div className="max-w-7xl mx-auto grid grid-cols-2 gap-10">
            <div className="pl-[20px]">
              <h2 className="text-2xl font-serif font-semibold mb-6 tracking-wide pt-[150px] pl-[20px]">
                STATUTORY APPROVALS:
              </h2>
              <ul className="space-y-5 text-gray-700 text-[15px] leading-relaxed pr-[10px]">
                <li className="flex items-start gap-2">
                  <span className="text-lg ">»</span>
                  Environmental clearance by SEIAA, Telangana State
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lg" >»</span>
                  HMDA No. 035626/SKP/R1/U6/HMDA/20032020
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-lg">»</span>
                  TS RERA Registration No. P01100002646
                  <br />
                  <a
                    href="https://www.rera.telangana.gov.in"
                    className="text-blue-600 underline"
                  >
                    www.rera.telangana.gov.in
                  </a>
                </li>
              </ul>
            </div>
            <div className="pr-[20px]">
              <h2 className="text-2xl font-serif font-semibold text-center mb-8 tracking-wide pt-[120px]">
                APPROVED BANKS FOR HOME LOAN
              </h2>

              <div className="grid grid-cols-2 gap-10">
                <div className="bg-white shadow-md rounded-md p-4">
                  <h3 className="bg-[#0c2444] text-white text-center py-2 rounded-md font-semibold">
                    PUBLIC SECTOR BANKS
                  </h3>

                  <div className="grid grid-rows-4 gap-4 py-4">
                    <Image src="/sbi.jpg" alt="SBI" width={250} height={70} />
                    <Image src="/boi.jpg" alt="Bank of India" width={250} height={70} />
                    <Image src="/unionbank.jpg" alt="Union Bank" width={250} height={70} />
                    <Image src="/bob.jpg" alt="Bank of Baroda" width={250} height={70} />
                  </div>
                </div>
                <div className="bg-white shadow-md rounded-md p-4">
                  <h3 className="bg-[#0c2444] text-white text-center py-2 rounded-md font-semibold">
                    PRIVATE BANKS
                  </h3>
                  <div className="grid grid-rows-7 gap-4 py-4">
                    <Image src="/hdfc.jpg" alt="HDFC Bank" width={250} height={40} />
                    <Image src="/icici.jpg" alt="ICICI Bank" width={250} height={40} />
                    <Image src="/axis.jpg" alt="AXIS Bank" width={250} height={40} />
                    <Image src="/kotak.jpg" alt="Kotak Bank" width={250} height={40} />
                    <Image src="/bajaj.jpg" alt="Bajaj Finance" width={250} height={40} />
                    <Image src="/int.jpg" alt="L&T Finance" width={250} height={40} />
                    <Image src="/lichfi.jpg" alt="LIC HFL" width={250} height={45} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="w-full bg-[#00194A] py-16 flex flex-col items-center text-white h-[350px] pt-[20px]">
        <div className="mb-10">
          <Image
            src="/Logo.jpg"
            width={140}
            height={80}
            alt="Muppa Inspired Living"
          />
        </div>
        <div className="flex justify-center space-x-[30px] text-sm tracking-widest uppercase mt-[10px]">
          <span className="text-[white]">Home</span>
          <span className="text-[white]">About Us</span>
          <span className="text-[white]">Projects</span>
          <span className="text-[white]">Careers</span>
          <span className="text-[white]"> Contact Us</span>
        </div>
        <div className="flex flex-wrap justify-center gap-10 mt-6 text-sm tracking-widest uppercase mt-[10px]">
          <span className="cursor-pointer hover:text-gray-300 text-[white]">
            Royal Living @ Indraprastha
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-10 mt-6 text-sm tracking-widest uppercase space-x-[30px]">
          <span className="cursor-pointer bg-white text-[white] px-6 py-1 rounded-sm shadow-sm mt-[10px]">
            Muppa’s Melody
          </span>
          <span className="cursor-pointer hover:text-gray-300 mt-[10px] text-[white] ">
            Muppa’s Indraprastha
          </span>
          <span className="cursor-pointer hover:text-gray-300 mt-[10px] text-[white]">
            Life @ Melody
          </span>
        </div>
        <div className="flex flex-wrap justify-center gap-10 mt-6 text-sm tracking-widest uppercase mt-[10px] space-x-[30px]">
          <span className="cursor-pointer hover:text-gray-300 text-[white]">
            Privacy Policy
          </span>
          <span className="cursor-pointer hover:text-gray-300 text-[white]">
            Blogs
          </span>
        </div>
        <div className="mt-8 flex flex-col items-center cursor-pointer  mt-[10px]">
          <div className="text-xl text-[white]">⌄</div>
          <span className="uppercase text-xs tracking-widest mt-1 text-[white]">
            More
          </span>
        </div>
      </div>
    </div>
  </>
  );
}

