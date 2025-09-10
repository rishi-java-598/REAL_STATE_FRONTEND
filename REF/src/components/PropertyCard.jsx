import React, { useEffect, useState } from 'react';
import {  useDispatch } from 'react-redux';
import styles  from './styles.module.css'
import {  useNavigate } from 'react-router-dom';
import {  MapPin,  Building, Bed, Square } from 'lucide-react';
export  const  PropertyCard = ({ property }) => {
    const dispatch = useDispatch();
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      className={{
        ...styles.propertyCard,
        ...(isHovered ? styles.propertyCardHover : {})
      }}
      style={{cursor: 'pointer'}}
      onClick={() => {
            dispatch({ type: 'properties/setCurrentProperty', payload: property });

        navigate(`/property/${property.id}`);
       }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={property.image}
        alt={property.name}
        className={styles.propertyImage}
      />
      <div className={styles.propertyContent}>
        <div className={styles.propertyHeader}>
          <h3 className={styles.propertyName}>{property.name}</h3>
          <div className={styles.propertyPrice}>
            ₹{property.price.toLocaleString()}
          </div>
        </div>
        
        <div className={styles.propertyDetails}>
          <div className={styles.propertyDetailRow}>
            <MapPin size={16} />
            {property.city}
          </div>
          <div className={styles.propertyDetailRow}>
            <Building size={16} />
            {property.owner}
          </div>
          {property.bedrooms > 0 && (
            <div className={styles.propertyDetailRow}>
              <Bed size={16} />
              {property.bedrooms} Bedrooms
            </div>
          )}
          <div className={styles.propertyDetailRow}>
            <Square size={16} />
            {property.area}
          </div>
        </div>
        
        <span className={styles.propertyType}>
          {property.type}
        </span>
      </div>
    </div>
  );
};
