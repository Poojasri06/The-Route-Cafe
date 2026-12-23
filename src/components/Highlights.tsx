const posters = [
  ["sandwich", "Veg and chicken sandwich"], ["popcorn", "Crispy chicken popcorn"], ["momos", "Chicken and veg momos"], ["strips", "Crispy chicken strips"],
  ["coffee", "Flavoured coffee: classic, hazelnut, vanilla and butterscotch"], ["veg-roll", "Veg roll"], ["cake", "Route Cafe special cake"],
];

export default function Highlights() {
  return (
    <section className="section" id="favourites">
      <div className="container">
        <h2 className="section-title">From our kitchen</h2>
        <p className="section-sub">Made to order, ready in 5–7 minutes.</p>
        <div className="posters">
          {posters.map(([file, alt]) => (
            <a key={file} href="#menu"><img src={`${import.meta.env.BASE_URL}img/posters/${file}.jpg`} alt={alt} loading="lazy" /></a>
          ))}
        </div>
      </div>
    </section>
  );
}
