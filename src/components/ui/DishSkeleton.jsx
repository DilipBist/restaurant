const DishSkeleton = () => {
  return (
    <div className="dishes_details skeleton">
      <div className="dish_photo skeleton-box"></div>

      <div className="title_dish">
        <div className="skeleton-line short"></div>
        <div className="skeleton-line"></div>
      </div>
    </div>
  );
};

export default DishSkeleton;
