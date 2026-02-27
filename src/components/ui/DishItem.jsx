const DishItem = ({image, title, price, description}) => {
  return (
    <>
      <div className="dishes_details">
        <div className="dish_photo">
          <img src={image} alt={title} />
        </div>
        <div className="title_dish">
          <div className="d-flex align-items-center gap-2 gap-lg-3">
            <h5>{title}</h5>
            <span>- - - - </span>
            <h6>${price}</h6>
          </div>
          <p>
            {description}
          </p>
        </div>
      </div>
    </>
  );
};

export default DishItem;
