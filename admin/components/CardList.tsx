import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const popularProducts = [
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
];

const latestTransactions = [
  {
    id: 1,
    title: "შეკვეთის გადახდა",
    badge: "Mariam Razmadze",
    image: "https://picsum.photos/200/300",
    count: 1500,
  },
  {
    id: 2,
    title: "შეკვეთის გადახდა",
    badge: "Giorgi Beridze",
    image: "https://picsum.photos/seed/2/200/300",
    count: 2400,
  },
  {
    id: 3,
    title: "შეკვეთის გადახდა",
    badge: "Nino Kapanadze",
    image: "https://picsum.photos/seed/3/200/300",
    count: 1100,
  },
  {
    id: 4,
    title: "შეკვეთის გადახდა",
    badge: "Luka Tsiklauri",
    image: "https://picsum.photos/seed/4/200/300",
    count: 3200,
  },
  {
    id: 5,
    title: "შეკვეთის გადახდა",
    badge: "Tamar Gelashvili",
    image: "https://picsum.photos/seed/5/200/300",
    count: 900,
  },
];

export default function CardList({ title }: { title: string }) {
  return (
    <div className="">
      <h1 className="text-lg font-medium mb-6">{title}</h1>
      <div className="flex flex-col gap-2">
        {title === "პოპულარული პროდუქტები"
          ? popularProducts.map((item) => (
              <Card
                key={item.id}
                className="flex-row items-center justify-between gap-4 px-4 has-data-[slot=card-footer]:pb-(--card-spacing)"
              >
                <div className="w-12 h-12 rounded-sm relative overflow-hidden">
                  <Image
                    src={Object.values(item.images)[0] || ""}
                    alt={item.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <CardContent className="flex-1 p-0">
                  <CardTitle className="text-sm font-medium">
                    {item.name}
                  </CardTitle>
                </CardContent>
                <CardFooter className="border-t-0 bg-transparent rounded-none p-0">
                  {item.price} ₾
                </CardFooter>
              </Card>
            ))
          : latestTransactions.map((item) => (
              <Card
                key={item.id}
                className="flex-row items-center justify-between gap-4 px-4 has-data-[slot=card-footer]:pb-(--card-spacing)"
              >
                <div className="w-12 h-12 rounded-sm relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <CardContent className="flex-1 p-0">
                  <CardTitle className="text-sm font-medium">
                    {item.title}
                  </CardTitle>
                  <Badge variant="secondary">{item.badge}</Badge>
                </CardContent>
                <CardFooter className="border-t-0 bg-transparent rounded-none p-0">
                  {item.count / 1000}K
                </CardFooter>
              </Card>
            ))}
      </div>
    </div>
  );
}
