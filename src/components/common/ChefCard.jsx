
const ChefCard = ({image, chefName, position}) => {
  return (
    <>
        <div className="chef_data_container">
          <div className="chef_image">
            <img src={image} alt="Chefs Image" />
          </div>
          <div className="chef_data">
            <h3>{chefName}</h3>
            <p>{position}</p>
          </div>
        </div>
    </>
  );
};

export default ChefCard;
