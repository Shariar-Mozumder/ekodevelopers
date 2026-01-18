export default function CareerPage() {
  return (
    <div>
      <div className="page-hero">
        <div className="container mx-auto px-4">
          <h1>Career</h1>
          <p>Join our team and build the future with us</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6">Open Positions</h2>
        <p className="text-gray-600 mb-8">
          We're always looking for talented individuals to join our team.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">Senior Project Manager</h3>
            <p className="text-gray-500 mb-3">Dhaka, Bangladesh</p>
            <p className="text-gray-600 mb-4">
              We are looking for an experienced Project Manager to oversee our real estate
              development projects.
            </p>
            <button className="btn btn-primary">Apply Now</button>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-2">Sales Executive</h3>
            <p className="text-gray-500 mb-3">Dhaka, Bangladesh</p>
            <p className="text-gray-600 mb-4">
              Join our sales team and help customers find their dream homes.
            </p>
            <button className="btn btn-primary">Apply Now</button>
          </div>
        </div>
      </div>
    </div>
  )
}
