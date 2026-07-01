import { Link } from "react-router-dom";

const trendingTopics = [
  {
    id: 1,
    title: "#Pushpa2",
    posts: "25.4K Posts",
  },
  {
    id: 2,
    title: "#Prabhas",
    posts: "19.2K Posts",
  },
  {
    id: 3,
    title: "#RRR",
    posts: "14.6K Posts",
  },
  {
    id: 4,
    title: "#Hyderabad",
    posts: "10.8K Posts",
  },
  {
    id: 5,
    title: "#Tollywood",
    posts: "32K Posts",
  },
  {
    id: 6,
    title: "#JavaDeveloper",
    posts: "8.7K Posts",
  },
  {
    id: 7,
    title: "#Telangana",
    posts: "6.5K Posts",
  },
  {
    id: 8,
    title: "#AndhraPradesh",
    posts: "7.1K Posts",
  },
];

const Trending = () => {
  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h2 className="text-lg font-bold mb-4">
        🔥 Trending in Telugu States
      </h2>

      <div className="space-y-3">
        {trendingTopics.map((topic) => (
          <Link
            key={topic.id}
            to={`/explore?tag=${topic.title}`}
            className="block p-3 rounded-lg hover:bg-gray-100 transition"
          >
            <h3 className="font-semibold text-blue-600">
              {topic.title}
            </h3>

            <p className="text-gray-500 text-sm">
              {topic.posts}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Trending;