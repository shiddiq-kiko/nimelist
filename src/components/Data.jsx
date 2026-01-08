import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getDetail } from "../services/jikanService";
import Loading from "./Loading";
import DataDetail from "./DataDetail.jsx";
import Toastify from "toastify-js";

const Data = () => {
  const { type, id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const detail = await getDetail(type.toLowerCase(), id);
        setData(detail);
      } catch (err) {
        Toastify({
          text: "Failed to fetch details",
          backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
        }).showToast();
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [type, id]);

  if (loading) return <Loading />;
  if (!data) return <div className="container text-center mt-5">Data not found</div>;

  return (
    <div className="container">
      <div className="data-detail">
        <DataDetail el={data} />
      </div>
    </div>
  );
};

export default Data;