import { useState, useEffect } from "react";

export const LocationList = () => {
  const [locations, setLocations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetchLocations().then((data) => {
      setLocations(data);
      setIsLoading(false);
    });
  }, []);

  if (isLoading) {
    return <div className="loading">Загрузка локаций...</div>;
  }

  return (
    <div className="location-list">
      {locations.map((location) => (
        <LocationItem key={location.id} location={location} />
      ))}
    </div>
  );
};