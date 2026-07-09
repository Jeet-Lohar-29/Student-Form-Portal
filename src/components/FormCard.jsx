import React from 'react';
import { Link } from 'react-router-dom';

const FormCard = ({ title, description, linkTo, buttonText }) => {
  return (
    <div className="form-card">
      <h3 className="form-card-title">{title}</h3>
      <p className="form-card-description">{description}</p>
      <Link to={linkTo} className="btn btn-primary form-card-button">
        {buttonText}
      </Link>
    </div>
  );
};

export default FormCard;
