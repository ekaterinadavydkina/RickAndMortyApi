import { useEffect, useState } from "react";
import { fetchEpisodes, fetchCharacters, fetchLocations } from "../api";
import "./Rick.css";

export const Rick = () => {
  const [episodes, setEpisodes] = useState([]);
  const [charactersByEpisodes, setCharactersByEpisodes] = useState({});
  const [isLoadingByEpisodes, setIsLoadingByEpisodes] = useState({});
  
  const [locations, setLocations] = useState([]);
  const [isLoadingLocations, setIsLoadingLocations] = useState(true);

  
  useEffect(() => {
    
    fetchEpisodes().then((data) => {
      console.log(data);
      setEpisodes(data);
    });
    
    fetchLocations().then((data) => {
      console.log("Локации:", data);
      setLocations(data);
      setIsLoadingLocations(false);
    });
  }, []);

  const handleEpisodeClick = (episode) => {
    const ids = episode.characters.map((character) => {
      const id = character.split("/").pop();
      return id;
    });

    setIsLoadingByEpisodes({ ...isLoadingByEpisodes, [episode.id]: true });

    fetchCharacters(ids).then((data) => {
      console.log(data);
      setCharactersByEpisodes({ ...charactersByEpisodes, [episode.id]: data });
      setIsLoadingByEpisodes({ ...isLoadingByEpisodes, [episode.id]: false });
    });
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Alive":
        return "character-alive";
      case "Dead":
        return "character-dead";
      default:
        return "character-unknown";
    }
  };

  return (
    <div>
      {}
      {episodes.map((episode) => (
        <div
          key={episode.id}
          className="episode"
          onClick={() => handleEpisodeClick(episode)}
        >
          <h3>{episode.episode + ": " + episode.name}</h3>
          <div className="characters-container">
            {isLoadingByEpisodes[episode.id] && (
              <div className="loading">Загрузка...</div>
            )}
            {charactersByEpisodes[episode.id]?.map((character) => (
              <div
                key={episode.id + ":" + character.id}
                className={"character " + getStatusClass(character.status)}
              >
                <div className="character-left">
                  <img src={character.image} alt={character.name} />
                </div>
                <div className="character-right">
                  <h3>{character.name}</h3>
                  <div>Вид: {character.species}</div>
                  <div>Пол: {character.gender}</div>
                  <div>Локация: {character.location.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {}
      <h2>Локации</h2>
      {isLoadingLocations ? (
        <div className="loading">Загрузка локаций...</div>
      ) : (
        locations.map((location) => (
          <div key={location.id} className="location">
            <h4>{location.name}</h4>
            <p>Тип: {location.type}</p>
            <p>Измерение: {location.dimension}</p>
          </div>
        ))
      )}
    </div>
  );
};