export default function Footer() {
  return (
    <footer className="w-full bg-[#f9f3f0] py-4 mt-[590px] md:mt-[590px]  fixed
    ">
      <div className="max-w-7xl mx-auto grid grid-cols-3 items-center px-6">
        <div className="flex items-center space-x-2 text-gray-700 text-sm font-semibold">
          <img src="/enquiry.png" alt="icon" />
          <span>Enquiry</span>
        </div>
        <div className="flex justify-center items-center space-x-14 text-gray-700 text-sm font-semibold">
          <div className="flex items-center space-x-2 pr-[30px]">
            <img src="./phone.png" alt="icon" />
            <span>91 08 08 08 08</span>
          </div>

          <div className="flex items-center space-x-2">
            <img src="./whatsapp.png" alt="icon" />
            <span>91 08 08 08 08</span>
          </div>
        </div>
        <div className="flex justify-end items-center space-x-10 text-2xl">
          <img src="./insta.png" alt="icon" className="pr-[20px]" />
          <img src="./youtube.png" alt="icon" className="pr-[20px]" />
          <img src="./book.png" alt="icon" className="pr-[20px]" />
          <img src="./link.png" alt="icon" className="pr-[10px]" />
        </div>
      </div>
    </footer>
  );
}
