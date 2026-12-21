import React from 'react';
import axios from "axios";
import { useEffect, useState } from 'react';
import { toast } from "react-hot-toast";



export function useFech(url, query = "") {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        async function fetchData() {
            try {
                setIsLoading(true);
                const response = await axios.get(`${url}?${query}`);
                setData(response.data);
            } catch (err) {
                setData([]);
                toast.error(err?.message);
            } finally {
                setIsLoading(false);
            }
        }
        fetchData();
    }
        , [query, url]);
    return { isLoading, data }; 
  
}

export default useFech
