function Card(props) {

  return (

    <div className="card">

      <h3>{props.name}</h3>

      <p>{props.price}</p>

      <button>Buy Now</button>

    </div>

  );

}

export default Card;