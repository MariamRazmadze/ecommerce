import { columns, User } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<User[]> {
  // Fetch data from your API here.
  return [
    {
      id: "69",
      avatar: "https://picsum.photos/seed/69/200/200",
      fullName: "m",
      email: "m@example.com",
      status: "active",
    },
    {
      id: "37",
      avatar: "https://picsum.photos/seed/37/200/200",
      fullName: "nino",
      email: "nino@example.com",
      status: "active",
    },
    {
      id: "82",
      avatar: "https://picsum.photos/seed/82/200/200",
      fullName: "giorgi",
      email: "giorgi@example.com",
      status: "active",
    },
    {
      id: "74",
      avatar: "https://picsum.photos/seed/74/200/200",
      fullName: "levan",
      email: "levan@example.com",
      status: "inactive",
    },
    {
      id: "77",
      avatar: "https://picsum.photos/seed/77/200/200",
      fullName: "luka",
      email: "luka@example.com",
      status: "active",
    },
    {
      id: "5",
      avatar: "https://picsum.photos/seed/5/200/200",
      fullName: "carmella",
      email: "carmella@example.com",
      status: "active",
    },
    {
      id: "78",
      avatar: "https://picsum.photos/seed/78/200/200",
      fullName: "david",
      email: "david@example.com",
      status: "active",
    },
    {
      id: "66",
      avatar: "https://picsum.photos/seed/66/200/200",
      fullName: "salome",
      email: "salome@example.com",
      status: "inactive",
    },
    {
      id: "51",
      avatar: "https://picsum.photos/seed/51/200/200",
      fullName: "monserrat",
      email: "monserrat@example.com",
      status: "active",
    },
    {
      id: "87",
      avatar: "https://picsum.photos/seed/87/200/200",
      fullName: "ken",
      email: "ken@example.com",
      status: "active",
    },
    {
      id: "89",
      avatar: "https://picsum.photos/seed/89/200/200",
      fullName: "silas",
      email: "silas@example.com",
      status: "active",
    },
    {
      id: "9",
      avatar: "https://picsum.photos/seed/9/200/200",
      fullName: "abe",
      email: "abe@example.com",
      status: "inactive",
    },
  ];
}

export default async function UsersPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10">
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">გადახდები</h1>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
