function Tarjeta(props) {
  return (
    <div className="card">
      <img className="card-img-top" src={props.imagen} alt="" />
      <h2>{props.nombre}</h2>
      <p>{props.descripcion}</p>
      <a href={props.enlace}>Hace click</a>
    </div>
  );
}
export default Tarjeta;
