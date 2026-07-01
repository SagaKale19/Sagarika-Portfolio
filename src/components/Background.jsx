function Background() {
  const stars = Array.from({ length: 80 });

  return (
    <div className="background-layer">
      {stars.map((_, index) => (
        <span
          key={index}
          className="star"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
          }}
        ></span>
      ))}
    </div>
  );
}

export default Background;