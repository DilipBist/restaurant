const DishCard = ({ dish }) => {
  console.log(dish)
  return (
    <>
      <div className="dishes_details">
        <div className="dish_photo">
          <img src={dish.image} alt="Food image" />
        </div>
        <div className="title_dish">
          <div className="d-flex align-items-center gap-2 gap-lg-3">
            <h5>{dish.title}</h5>
            <span>- - - - - - </span>
            <h6>$12.32</h6>
          </div>
          <p>{dish.description}</p>
        </div>
      </div>
    </>
  );
};
export default DishCard;
