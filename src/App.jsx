import React, { useEffect, useState } from "react";
import api from "./config/axios";
import Card from "./components/Card";
import Pagination from "./components/Pagination";

const App = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get("/products", {
          params: {
            limit: 6,
            skip: (page - 1) * 6,
          },
        });
        console.log(res);

        const products = res.data.products;

        setProducts(products);
      } catch (err) {
        console.log("err---", err);
      }
    })();
  }, [page]);

  function nextPage() {
    setPage(page + 1);
  }

  console.log("---page", page);

  return (
    <section className="mt-[50px]">
      <div className="grid grid-cols-3 gap-x-[6px] gap-y-[6px] w-[1000px] mx-auto">
        {products.map((product) => (
          <Card product={product} key={product.id} />
        ))}
      </div>
      <div className="container mx-auto flex items-center justify-center p-5">
        <Pagination nextPage={nextPage} />
      </div>
    </section>
  );
};

export default App;