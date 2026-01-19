const habitablePlanets = planets
  .filter(p =>
    p.temperature >= 253 &&
    p.temperature <= 323 &&
    p.distance >= 0.75 &&
    p.distance <= 1.5
  )
  .map(p => p.name);

console.log(habitablePlanets);
