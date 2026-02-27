import { Link } from "react-router-dom";

function ButtonLink({to, text, className}) {
  return (
    <>
      <Link to={to}>
        <div className={className}>{text}</div>
      </Link>
    </>
  );
}

export default ButtonLink;
