import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";

import { getRouter } from "./router";
import { CartProvider } from "./lib/cart"; // <-- path adjust karo

import "./index.css";

const router = getRouter();

createRoot(document.getElementById("root")).render(
  <StrictMode>
       <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </StrictMode>
);