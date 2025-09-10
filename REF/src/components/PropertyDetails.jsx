import React, { useEffect, useState } from 'react';
import {  useDispatch, useSelector } from 'react-redux';
import styles  from './styles.module.css'
import { clearCurrentProperty } from '../store/propertiesSlice.js';
import { fetchPropertyById } from '../store/propertiesSlice.js';
import {  MapPin, DollarSign, Building, ArrowLeft, Star, Bed, Bath, Square } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { addToCart } from '../store/cartSlice.js';
export  const  PropertyDetails = ({ propertyId, onBack }) => {
    const pid =  useParams().id;
    
    
  const dispatch = useDispatch();
  const { currentProperty, items, loading, error } = useSelector(state => state.properties);
  const { items: cartItems } = useSelector(state => state.cart);

useEffect(() => {
  if (!propertyId) return;

  dispatch(fetchPropertyById(propertyId))
    .unwrap()
    .then((property) => {
      dispatch({ type: 'properties/setCurrentProperty', payload: property });
    })
    .catch(() => {
   
      setTimeout(() => onBack(), 2000);
    });

  return () => {
    dispatch(clearCurrentProperty());
  };
}, [propertyId, dispatch, onBack]);

  const handleAddToCart = () => {
    if (currentProperty) {
      const isAlreadyInCart = cartItems.some(item => item.id === currentProperty.id);
      
      if (isAlreadyInCart) {
       
      } else {
        dispatch(addToCart(currentProperty));
       
      }
    }
  };

  if (loading) {
    return <div className={styles.loading}>Loading property details...</div>;
  }

  if (error) {
    return (
      <div className={styles.error}>
        Property not found. 
        <button onClick={onBack} className={{ marginLeft: '1rem', padding: '0.5rem 1rem' }}>
          Back to Listings
        </button>
      </div>
    );
  }

  if (!currentProperty) {
    return <div className={styles.loading}>Property not found...</div>;
  }

  const isInCart = cartItems.some(item => item.id === currentProperty.id);

  return (
    <div className={styles.detailsContainer}>
      <div className={styles.detailsHeader}>
        <button
          className={styles.backButton}
          onClick={onBack}
        >
          <ArrowLeft size={20} />
        </button>
        <img
          src={currentProperty.image}
          alt={currentProperty.name}
          className={styles.detailsImage}
        />
      </div>
      
      <div className={styles.detailsContent}>
        <h1 className={styles.detailsTitle}>{currentProperty.name}</h1>
        <div className={styles.detailsPrice}>
          ₹{currentProperty.price.toLocaleString()}
        </div>
        
        <p className={{ marginBottom: '2rem', color: '#6b7280', lineHeight: '1.6' }}>
          {currentProperty.description}
        </p>
        
        <div className={styles.detailsGrid}>
          <div className={styles.detailsItem}>
            <MapPin size={20} color="#3b82f6" />
            <div>
              <div className={{ fontWeight: '600' }}>Location</div>
              <div className={{ color: '#6b7280' }}>{currentProperty.city}</div>
            </div>
          </div>
          
          <div className={styles.detailsItem}>
            <Building size={20} color="#3b82f6" />
            <div>
              <div className={{ fontWeight: '600' }}>Type</div>
              <div className={{ color: '#6b7280' }}>{currentProperty.type}</div>
            </div>
          </div>
          
          <div className={styles.detailsItem}>
            <Square size={20} color="#3b82f6" />
            <div>
              <div className={{ fontWeight: '600' }}>Area</div>
              <div className={{ color: '#6b7280' }}>{currentProperty.area}</div>
            </div>
          </div>
          
          <div className={styles.detailsItem}>
            <DollarSign size={20} color="#3b82f6" />
            <div>
              <div className={{ fontWeight: '600' }}>Owner</div>
              <div className={{ color: '#6b7280' }}>{currentProperty.owner}</div>
            </div>
          </div>
          
          {currentProperty.bedrooms > 0 && (
            <div className={styles.detailsItem}>
              <Bed size={20} color="#3b82f6" />
              <div>
                <div className={{ fontWeight: '600' }}>Bedrooms</div>
                <div className={{ color: '#6b7280' }}>{currentProperty.bedrooms}</div>
              </div>
            </div>
          )}
          
          {currentProperty.bathrooms > 0 && (
            <div className={styles.detailsItem}>
              <Bath size={20} color="#3b82f6" />
              <div>
                <div className={{ fontWeight: '600' }}>Bathrooms</div>
                <div className={{ color: '#6b7280' }}>{currentProperty.bathrooms}</div>
              </div>
            </div>
          )}
          
          {currentProperty.rating && (
            <div className={styles.detailsItem}>
              <Star size={20} color="#f59e0b" />
              <div>
                <div className={{ fontWeight: '600' }}>Rating</div>
                <div className={{ color: '#6b7280' }}>{currentProperty.rating}/5</div>
              </div>
            </div>
          )}
        </div>
        
        {currentProperty.amenities && currentProperty.amenities.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem', fontWeight: '600' }}>
              Amenities
            </h3>
            <div style={{ 
              display: 'flex', 
              flexWrap: 'wrap', 
              gap: '0.5rem' 
            }}>
              {currentProperty.amenities.map((amenity, index) => (
                <span
                  key={index}
                  style={{
                    padding: '0.5rem 1rem',
                    backgroundColor: '#f3f4f6',
                    borderRadius: '9999px',
                    fontSize: '0.875rem',
                    color: '#374151'
                  }}
                >
                  {amenity}
                </span>
              ))}
            </div>
          </div>
        )}
        
        <button
          style={{
            backgroundColor: isInCart ? '#9191949f' : '#ffffffff',
            cursor: isInCart ? 'not-allowed' : 'pointer',
            color:isInCart ? '#0b0b0bff' : '#000000ff',
            padding:'10px 10px',
            borderRadius:'10px',
            width:'100%',
          }}
          onClick={handleAddToCart}
          disabled={isInCart}
        >
          {isInCart ? 'Already in Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};