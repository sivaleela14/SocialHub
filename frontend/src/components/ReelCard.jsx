import React, { useState } from "react";

const ReelCard = ({ videoUrl, username, description, likes, comments }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="reel-card">
      {/* Video */}
      <video
        className="reel-video"
        src={videoUrl}
        controls
        loop
        autoPlay
        muted
      />

      {/* Overlay info */}
      <div className="reel-overlay">
        <div className="reel-left">
          <h4>@{username}</h4>
          <p>{description}</p>
        </div>

        <div className="reel-actions">
          <button onClick={() => setLiked(!liked)}>
            ❤️ {liked ? likes + 1 : likes}
          </button>

          <button>💬 {comments}</button>

          <button>🔗 Share</button>
        </div>
      </div>

      {/* Basic styling (inline suggestion if you don’t use CSS file) */}
      <style>{`
        .reel-card {
          position: relative;
          width: 100%;
          height: 100vh;
          background: black;
          overflow: hidden;
        }

        .reel-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .reel-overlay {
          position: absolute;
          bottom: 0;
          width: 100%;
          display: flex;
          justify-content: space-between;
          padding: 15px;
          color: white;
          background: linear-gradient(to top, rgba(0,0,0,0.6), transparent);
        }

        .reel-actions {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        button {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          font-size: 16px;
        }
      `}</style>
    </div>
  );
};

export default ReelCard;