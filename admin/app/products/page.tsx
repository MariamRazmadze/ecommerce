import { columns, Product } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<Product[]> {
  // Fetch data from your API here.
  return [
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
        white: "/products/1/white.png",
        gray: "/products/1/gray.png",
        beige: "/products/1/beige.png",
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
        gray: "/products/2/gray.png",
        blue: "/products/2/blue.png",
        white: "/products/2/white.png",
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
        white: "/products/3/white.png",
        beige: "/products/3/beige.png",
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
        beige: "/products/4/beige.png",
        green: "/products/4/green.png",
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
        blue: "/products/5/blue.png",
        purple: "/products/5/purple.png",
        white: "/products/5/white.png",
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
        gray: "/products/6/gray.png",
        black: "/products/6/black.png",
        blue: "/products/6/blue.png",
      },
    },
  ];
}

export default async function ProductsPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10">
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">პროდუქტები</h1>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
