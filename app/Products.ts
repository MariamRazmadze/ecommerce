import { ProductType } from "./types";
// TEMPORARY

const products: ProductType[] = [
  {
    id: 1,
    name: "CloudRest Memory Foam Mattress",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 349.9,
    sizes: ["90x200", "120x200", "140x200", "160x200", "180x200"],
    colors: ["white", "gray", "beige"],
    images: {
      white: "/products/1w.png",
      gray: "/products/1g.png",
      beige: "/products/1be.png",
    },
  },
  {
    id: 2,
    name: "DreamCore Hybrid Pocket Spring",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 499.9,
    sizes: ["140x200", "160x200", "180x200", "200x200"],
    colors: ["gray", "blue", "white"],
    images: {
      gray: "/products/2g.png",
      blue: "/products/2bl.png",
      white: "/products/2w.png",
    },
  },
  {
    id: 3,
    name: "OrthoFirm Support Mattress",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 279.9,
    sizes: ["90x200", "120x200", "140x200", "160x200"],
    colors: ["white", "beige"],
    images: {
      white: "/products/3w.png",
      beige: "/products/3be.png",
    },
  },
  {
    id: 4,
    name: "NaturaLatex Organic Mattress",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 599.9,
    sizes: ["140x200", "160x200", "180x200"],
    colors: ["beige", "green"],
    images: {
      beige: "/products/4be.png",
      green: "/products/4gr.png",
    },
  },
  {
    id: 5,
    name: "LittleNest Kids Foam Mattress",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 149.9,
    sizes: ["70x140", "80x160", "90x190", "90x200"],
    colors: ["blue", "purple", "white"],
    images: {
      blue: "/products/5bl.png",
      purple: "/products/5p.png",
      white: "/products/5w.png",
    },
  },
  {
    id: 6,
    name: "FrostSleep Cooling Gel Mattress",
    shortDescription:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    description:
      "Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit. Lorem ipsum dolor sit amet consect adipisicing elit lorem ipsum dolor sit.",
    price: 429.9,
    sizes: ["120x200", "140x200", "160x200", "180x200"],
    colors: ["gray", "black", "blue"],
    images: {
      gray: "/products/6g.png",
      black: "/products/6b.png",
      blue: "/products/6bl.png",
    },
  },
];

export default products;
