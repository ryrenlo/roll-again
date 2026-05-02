function Dimg({ text, img, onClick }) {
  return (
    <div className="dice-card" onClick={onClick} role="button" tabIndex={0}>
      <img className="dice-img" src={img} alt={text} />
      <h2>{text}</h2>
    </div>
  );
}

export default Dimg;
