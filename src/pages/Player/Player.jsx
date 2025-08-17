import React, { useEffect, useState } from "react";
import "./Player.css";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { useNavigate, useParams } from "react-router-dom";

const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    typeof: "",
  });

  const url = `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`;
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzNWJjNWMzZTE4Y2NiNTQyYzZlMWM4ZmUxYjBhZjRhMCIsIm5iZiI6MTc1NDU1ODY5MS40MzgwMDAyLCJzdWIiOiI2ODk0NzBlM2Y4ZjEyNThiZjhhMzJiYjIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Oypid91lvmou6lBSz_3U4-8-1B8z68d_iBWA-E5UB5s",
    },
  };

  useEffect(() => {
    fetch(url, options)
      .then((response) => response.json())
      .then((response) => {
        console.log(response);
        setApiData(response.results[0]);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="player">
      <IoArrowBackCircleOutline
        className="img"
        onClick={() => {
          navigate(-2);
        }}
      />
      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title="trailer"
        frameBorder="0"
        allowFullScreen
      ></iframe>
      <div className="player-info">
        <p>{apiData.published_at.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
};

export default Player;
