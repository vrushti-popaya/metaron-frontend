"use client";

import { useState, useEffect } from "react";

export default function useGetProperty(id?: string) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (!id) return;

    async function fetchData() {
      const res = await fetch(`/api/listing?id=${id}`);
      const result = await res.json();
      setData(result);
    }

    fetchData();
  }, [id]);
  
  return  data ;
}
