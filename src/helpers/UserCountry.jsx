import axios from "axios";
import { useEffect, useState } from "react";
import LoaderRegion from "./LoaderRegion";

export default function UserCountry() {
  const [country, setCountry] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountry = async () => {
      try {
        const response = await axios.get('https://ipapi.co/json/');
        setCountry(response.data.country_name);
      } catch (err) {
        setError('Failed to fetch country information.');
      }
    };

    fetchCountry();
  }, []);

  return (
    <div>
      {country ? (
        <p>{country}</p>
      ) : error ? (
        <LoaderRegion />
      ) : (
        <LoaderRegion />
      )}
    </div>
  );
}