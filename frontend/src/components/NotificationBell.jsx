import React, { useState } from "react";

const NotificationBell = () => {
  const [open, setOpen] = useState(false);

  const notifications = [
    { id: 1, text: "New follower: John" },
    { id: 2, text: "Your post got 10 likes" },
    { id: 3, text: "Anna commented on your reel" },
  ];

  return (
    <div className="notification-wrapper">
      {/* Bell Icon */}
      <div className="bell" onClick={() => setOpen(!open)}>
        🔔
        <span className="badge">{notifications.length}</span>
      </div>

      {/* Dropdown */}
      {open && (
        <div className="dropdown">
          {notifications.map((n) => (
            <div key={n.id} className="item">
              {n.text}
            </div>
          ))}
        </div>
      )}

      <style>{`
        .notification-wrapper {
          position: relative;
        }

        .bell {
          font-size: 22px;
          cursor: pointer;
          position: relative;
        }

        .badge {
          position: absolute;
          top: -5px;
          right: -10px;
          background: red;
          color: white;
          font-size: 12px;
          border-radius: 50%;
          padding: 2px 6px;
        }

        .dropdown {
          position: absolute;
          right: 0;
          top: 30px;
          width: 220px;
          background: white;
          color: black;
          border-radius: 8px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.2);
          padding: 10px;
          z-index: 100;
        }

        .item {
          padding: 8px;
          border-bottom: 1px solid #eee;
          font-size: 14px;
        }

        .item:last-child {
          border-bottom: none;
        }
      `}</style>
    </div>
  );
};

export default NotificationBell;