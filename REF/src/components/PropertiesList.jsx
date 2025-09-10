import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles  from './styles.module.css'

import { fetchProperties } from '../store/propertiesSlice.js';
import { PropertyCard } from './PropertyCard.jsx';
export  const  PropertiesList = ({ onPropertyClick }) => {
  const dispatch = useDispatch();
  const { filteredItems, loading, error } = useSelector(state => state.properties);

  useEffect(() => {
    dispatch(fetchProperties());
  }, [dispatch]);

  if (loading) {
    return <div className={styles.loading}>Loading properties...</div>;
  }

  if (error) {
    return <div className={styles.error}>Error loading properties: {error}</div>;
  }

  if (filteredItems.length === 0) {
    return (
      <div className={styles.error}>
        No properties found matching your criteria. Try adjusting your filters.
      </div>
    );
  }

  return (
    <div className={styles.propertiesGrid}>
      {filteredItems.map(property => (
        <PropertyCard
          key={property.id}
          property={property}
          onClick={onPropertyClick}
        />
      ))}
    </div>
  );
};