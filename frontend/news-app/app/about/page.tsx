export default function AboutUs() {
  return (
    <div className="sm:flex items-center max-w-7xl mx-auto">
      <div className="sm:w-1/2 p-10">
        <div className="image object-center text-center">
          <img src="/logo.png" alt="About Us" />
        </div>
      </div>
      <div className="sm:w-1/2 p-5">
        <div className="text">
          <h2 className="my-4 font-bold text-3xl sm:text-4xl">
            About <span className="text-indigo-600">Us</span>
          </h2>
          <p className="text-gray-700">
            Something something here.
          </p>
        </div>
      </div>
    </div>
  );
}
