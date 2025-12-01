export default function MobileMenu({ onClose }) {
return (
<div className="fixed inset-0 bg-black bg-opacity-40 z-50">
<div className="absolute top-0 right-0 w-64 bg-white h-full shadow-lg p-6 space-y-4">
<button
onClick={onClose}
aria-label="Close Menu"
className="text-2xl mb-4"
>
✕
</button>


<a href="#" className="block text-gray-800 font-medium">Home</a>
<a href="#" className="block text-gray-800 font-medium">Luxury Villas at Special Price</a>
<a href="#" className="block text-gray-800 font-medium">Projects</a>
<a href="#" className="block text-gray-800 font-medium">Life @ Melody</a>
<a href="#" className="block text-gray-800 font-medium">Blogs</a>
<a href="#" className="block text-gray-800 font-medium">Contact Us</a>
</div>
</div>
);
}