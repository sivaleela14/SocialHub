import { useState } from "react";

const Suggestions = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Prabhas Fans",
      username: "@prabhas",
      avatar: "https://i.pravatar.cc/150?img=11",
      followed: false,
    },
    {
      id: 2,
      name: "Hyderabad Foodies",
      username: "@hydfood",
      avatar: "https://i.pravatar.cc/150?img=22",
      followed: false,
    },
    {
      id: 3,
      name: "Java Developers",
      username: "@javadev",
      avatar: "https://i.pravatar.cc/150?img=33",
      followed: false,
    },
    {
      id: 4,
      name: "MBU Students",
      username: "@mbu",
      avatar: "https://i.pravatar.cc/150?img=44",
      followed: false,
    },
    {
      id: 5,
      name: "Tollywood Updates",
      username: "@tollywood",
      avatar: "https://i.pravatar.cc/150?img=55",
      followed: false,
    },
  ]);

  const handleFollow = (id) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? { ...user, followed: !user.followed }
          : user
      )
    );
  };

  return (
    <div className="bg-white rounded-xl shadow p-5">
      <h2 className="text-lg font-bold mb-4">
        👥 Suggested For You
      </h2>

      <div className="space-y-4">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-12 h-12 rounded-full object-cover"
              />

              <div>
                <h3 className="font-semibold">
                  {user.name}
                </h3>

                <p className="text-gray-500 text-sm">
                  {user.username}
                </p>
              </div>
            </div>

            <button
              onClick={() => handleFollow(user.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                user.followed
                  ? "bg-gray-300 text-gray-800"
                  : "bg-blue-600 text-white hover:bg-blue-700"
              }`}
            >
              {user.followed ? "Following" : "Follow"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Suggestions;