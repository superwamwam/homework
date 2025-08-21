import { useState, useEffect } from 'react';
import type { City } from '../types';
import citiesData from '../assets/全国地级县级市中心点.json';

export const useCities = () => {
  const [allCities, setAllCities] = useState<City[]>([]);

  useEffect(() => {
    const flattenedCities: City[] = [];
    
    citiesData.forEach((city) => {
      flattenedCities.push({
        name: city.name,
        lon: city.lon,
        lat: city.lat,
      });

      if (city.children) {
        city.children.forEach((district) => {
          flattenedCities.push({
            name: `${district.name}市`,
            lon: district.lon,
            lat: district.lat,
          });
        });
      }
    });

    setAllCities(flattenedCities);
  }, []);

  return allCities;
};