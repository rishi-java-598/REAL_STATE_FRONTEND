import React, { useEffect, useState } from 'react';
import styles  from './styles.module.css'
import { setFilters, clearFilters } from '../store/propertiesSlice.js';
import { useDispatch, useSelector } from 'react-redux';import { Filter} from 'lucide-react';
export  const  Filters = () => {
  const dispatch = useDispatch();
  const { filters, items } = useSelector(state => state.properties);

  const cities = [...new Set(items.map(property => property.city))];
  const types = [...new Set(items.map(property => property.type))];

  const handleFilterChange = (filterName, value) => {
    dispatch(setFilters({ [filterName]: value }));
  };

  const handleClearFilters = () => {
    dispatch(clearFilters());
  };

  return (
    <div className={styles.filtersContainer}>
      <div className={styles.filtersHeader}>
        <Filter size={20} />
        Filter Properties
      </div>
      <div className={styles.filtersGrid}>
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Minimum Price (₹)</label>
          <input
            className={styles.filterInput}
            type="number"
            value={filters.minPrice}
            onChange={(e) => handleFilterChange('minPrice', parseInt(e.target.value) || 0)}
            min="0"
          />
        </div>
        
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Maximum Price (₹)</label>
          <input
            className={styles.filterInput}
            type="number"
            value={filters.maxPrice}
            onChange={(e) => handleFilterChange('maxPrice', parseInt(e.target.value) || 10000000)}
            min="0"
          />
        </div>
        
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>Property Type</label>
          <select
            className={styles.filterSelect}
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
          >
            <option value="">All Types</option>
            {types.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>
        
        <div className={styles.filterGroup}>
          <label className={styles.filterLabel}>City</label>
          <select
            className={styles.filterSelect}
            value={filters.city}
            onChange={(e) => handleFilterChange('city', e.target.value)}
          >
            <option value="">All Cities</option>
            {cities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>
        </div>
        
        <div className={styles.filterGroup}>
          <button
            className={styles.clearButton}
            onClick={handleClearFilters}
          >
            Clear Filters
          </button>
        </div>
      </div>
    </div>
  );
};