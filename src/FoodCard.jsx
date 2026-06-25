import { useEffect, useState } from "react";
import Card from "./Card";

function FoodCard() {

  const [foods, setFoods] = useState([]);

  useEffect(() => {

    fetch("http://localhost:5000/foods")
      .then((res) => res.json())
      .then((data) => setFoods(data));

  }, []);

  return (

    <section className="food">

      <h2>Popular Foods</h2>

      <div className="food-container">

        {
          foods.map((item) => (

            <Card
              key={item._id}
              name={item.name}
              price={"₹" + item.price}
            />

          ))
        }

      </div>

    </section>

  );

}

export default FoodCard;