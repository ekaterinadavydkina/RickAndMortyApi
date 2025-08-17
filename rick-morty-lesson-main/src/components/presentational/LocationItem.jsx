export const LocationItem = ({ location }) => {
    return (
      <div className="location-item">
        <h4>{location.name}</h4>
        <div>Тип: {location.type}</div>
        <div>Измерение: {location.dimension}</div>
      </div>
    );
  };