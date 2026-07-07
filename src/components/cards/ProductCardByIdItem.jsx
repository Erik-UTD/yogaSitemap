import { Grid } from "@mui/material";
import { doc, getDoc } from "firebase/firestore";
import React, { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../../firebase";
import Spinner from "../Spinner";
import ProductCardById from "./ProductCardById";

const ProductCardByIdItem = ({ darkMode }) => {
  const [product, setProduct] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const { productId } = useParams();
  const getProductById = useCallback(() => {
    const ref = doc(db, "Productos", productId);

    getDoc(ref)
      .then((snapshot) => {
        if (snapshot.exists()) {
          setProduct({ id: snapshot.id, ...snapshot.data() });
          setIsLoading(false);
        }
      })
      .catch((err) => console.log(err.msg));
  }, [productId]);

  useEffect(() => {
    getProductById();
  }, [getProductById]);

  return isLoading ? (
    <Spinner />
  ) : (
    <Grid>
      <ProductCardById product={product} darkMode={darkMode} />
    </Grid>
  );
};

export default ProductCardByIdItem;
