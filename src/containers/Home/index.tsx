import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import api from "urls/definedurl";

interface Product {
  id: string;
  name: string;
  price?: string;
  image: { small_image: string }[];
}

interface Category {
  categoryName: string;
  products: Product[];
}
interface ProductChild {
  id: string;
  name: string;
  price?: string;
  bottle_size?: string;
  loc_id?: string;
  image: { small_image: string }[];
}

interface Product {
  id: string;
  name: string;
  type: string;
  sku: string;
  image: { small_image: string }[];
  child?: Record<string, ProductChild>; // dynamic keys like "32332"
}

const Home: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const navigate = useNavigate();

  const fetchData = async () => {
    try {
      const res = await api.get("/api/connect/index/homepage", {
        params: {
          store_id: 1,
          zipcode: "02115",
          loc_id: 7379,
          courier_type: "express",
        },
      });

      const catData: Category[] = [];
      if (res.data.productsthirdcategory) {
        catData.push({
          categoryName: res.data.productsthirdcategory.categoryName,
          products: res.data.productsthirdcategory.products || [],
        });
      }
      if (res.data.productssecondcategory) {
        catData.push({
          categoryName: res.data.productssecondcategory.categoryName,
          products: res.data.productssecondcategory.products || [],
        });
      }
      if (res.data.productsfourthcategory) {
        catData.push({
          categoryName: res.data.productsfourthcategory.categoryName,
          products: res.data.productsfourthcategory.products || [],
        });
      }
      if (res.data.topproduct && Array.isArray(res.data.topproduct)) {
        catData.push({
          categoryName: "Top Products",
          products: res.data.topproduct,
        });
      }
      console.log("cshs", res.data.productsfourthcategory)

      setCategories(catData);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // scroll handler
  const scrollRow = (id: string, direction: "left" | "right") => {
    const el = document.getElementById(id);
    if (el) {
      const scrollAmount = direction === "right" ? 400 : -400;
      el.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      {categories.map((cat, idx) => {
        const rowId = `row-${idx}`;
        return (
          <div key={idx} style={{ marginBottom: "40px" }}>
            <h2 style={{ marginBottom: "10px" }}>{cat.categoryName}</h2>

            {/* Arrows */}
            <div style={{ position: "relative" }}>
              <button
                onClick={() => scrollRow(rowId, "left")}
                style={{
                  position: "absolute",
                  left: 0,
                  top: "40%",
                  zIndex: 10,
                }}
              >
                ◀
              </button>
              <button
                onClick={() => scrollRow(rowId, "right")}
                style={{
                  position: "absolute",
                  right: 0,
                  top: "40%",
                  zIndex: 10,
                }}
              >
                ▶
              </button>

              {/* Scrollable row */}
              <div
                id={rowId}
                style={{
                  display: "flex",
                  overflowX: "auto",
                  gap: "20px",
                  scrollBehavior: "smooth",
                  padding: "10px 40px",
                  
                }}
                
              >
                {cat.products.map((prod) => {
                  const firstChildKey = prod.child ? Object.keys(prod.child)[0] : null;
                  const firstChild = firstChildKey ? prod.child[firstChildKey] : null;

                  return (
                    <div key={prod.id} style={{ textAlign: "center" }}>
                      <LazyLoadImage
                        src={firstChild?.image?.[0]?.small_image}
                        alt={firstChild?.name || prod.name}
                        effect="blur"
                        style={{
                          width: "160px",
                          height: "160px",
                          objectFit: "cover",
                          borderRadius: "8px",
                        }}
                      />
                      <p style={{ fontWeight: "bold", margin: "5px 0" }}>
                        {firstChild?.name || prod.name}
                      </p>
                       {firstChild?.bottle_size && (
                        <p style={{ fontSize: "14px", color: "#666" }}>
                          {firstChild.bottle_size}
                        </p>
                      )}
                      <p style={{ color: "gray" }}>
                        {firstChild?.price ? `$${firstChild.price}` : "Price not available"}
                      </p>
                     
                    </div>
                  );
                })}

              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Home;
