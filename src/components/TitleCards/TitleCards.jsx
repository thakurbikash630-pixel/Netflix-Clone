import React, { useEffect, useRef, useState } from "react";
import "./TitleCards.css";
import cards_data from "../../assets/cards/cards_data";
import { Link } from "react-router-dom";

const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);
  const cardsRef = useRef();
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzNWJjNWMzZTE4Y2NiNTQyYzZlMWM4ZmUxYjBhZjRhMCIsIm5iZiI6MTc1NDU1ODY5MS40MzgwMDAyLCJzdWIiOiI2ODk0NzBlM2Y4ZjEyNThiZjhhMzJiYjIiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Oypid91lvmou6lBSz_3U4-8-1B8z68d_iBWA-E5UB5s",
    },
  };

  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${
        category ? category : "now_playing"
      }?language=en-US&page=1`,
      options
    )
      .then((response) => response.json())
      .then((response) => setApiData(response.results))
      .catch((err) => console.error(err));

    cardsRef.current.addEventListener("wheel", handleWheel);
  }, []);

  return (
    <div className="title-cards">
      <h2>{title ? title : "Popular on Netflix"}</h2>
      <div className="card-list " ref={cardsRef}>
        {apiData.map((cards, index) => {
          return (
            <Link to={`/player/${cards.id}`} className="card" key={index}>
              <img
                src={`https://image.tmdb.org/t/p/w500` + cards.backdrop_path}
                alt="image"
              />
              <p>{cards.original_title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default TitleCards;
