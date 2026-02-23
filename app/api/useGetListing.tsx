"use client";

import { useState, useEffect } from "react";

export default function useGetListing() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("/api/listing");
      const result = await res.json();
      setData(result);
    }

    fetchData();
  }, []);
  
  return  data ;
}
