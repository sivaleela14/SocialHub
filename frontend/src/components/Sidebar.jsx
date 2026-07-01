import { Link } from "react-router-dom";
import Trending from "./Trending";
import Suggestions from "./Suggestions";

const Sidebar = () => {
  return (
    <div className="space-y-6">
      
      {/* Navigation */}
      <div className="bg-white rounded-xl shadow p-4">
        <h2 className="font-bold text-lg mb-4">Navigation</h2>

        <div className="flex flex-col gap-3">
          <Link
            to="/"
            className="p-2 rounded-lg hover:bg-blue-50 hover:text-blue-600"
          >
            🏠 Home
          </Link>

          <Link
            to="/explore"
            className="p-2 rounded-lg hover:bg-blue-50 hover:text-blue-600"
          >
            🔍 Explore
          </Link>

          <Link
            to="/community"
            className="p-2 rounded-lg hover:bg-blue-50 hover:text-blue-600"
          >
            👥 Communities
          </Link>

          <Link
            to="/profile"
            className="p-2 rounded-lg hover:bg-blue-50 hover:text-blue-600"
          >
            👤 Profile
          </Link>
        </div>
      </div>

      {/* Telugu Communities */}
      <div className="bg-white rounded-xl shadow p-4">
        <h2 className="font-bold text-lg mb-4">
          🇮🇳 Popular Communities
        </h2>

        <div className="space-y-3">
          <div className="border-b pb-2">
            <p className="font-medium">Hyderabad</p>
            <p className="text-sm text-gray-500">15k members</p>
          </div>

          <div className="border-b pb-2">
            <p className="font-medium">Vizag</p>
            <p className="text-sm text-gray-500">8k members</p>
          </div>

          <div className="border-b pb-2">
            <p className="font-medium">Vijayawada</p>
            <p className="text-sm text-gray-500">6k members</p>
          </div>

          <div className="border-b pb-2">
            <p className="font-medium">MBU Students</p>
            <p className="text-sm text-gray-500">2k members</p>
          </div>

          <div>
            <p className="font-medium">Java Developers</p>
            <p className="text-sm text-gray-500">4k members</p>
          </div>
        </div>
      </div>

      {/* Trending */}
      <Trending />

      {/* Suggestions */}
      <Suggestions />
    </div>
  );
};

export default Sidebar;