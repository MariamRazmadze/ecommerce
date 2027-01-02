"use client";

import {
  Home,
  Inbox,
  Calendar,
  Search,
  Settings,
  LayoutDashboard,
  User2,
  ChevronUp,
  Plus,
  FolderKanban,
  ShoppingBasket,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "./ui/sidebar";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Sheet, SheetTrigger } from "./ui/sheet";
import EditUser from "./EditUser";
import AddOrder from "./AddOrder";
import AddUser from "./AddUser";
import AddCategory from "./AddCategory";
import AddProduct from "./AddProduct";

const items = [
  { title: "მთავარი", url: "/", icon: Home },
  { title: "შემოსულები", url: "#", icon: Inbox },
  { title: "კალენდარი", url: "#", icon: Calendar },
  { title: "ძიება", url: "#", icon: Search },
  { title: "პარამეტრები", url: "#", icon: Settings },
];

export default function AppSideBar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="py-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton render={<Link href="/" />}>
              <LayoutDashboard />
              <span>ადმინ პანელი</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>აპლიკაცია</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton render={<Link href={item.url} />}>
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                  {item.title === "შემოსულები" && (
                    <SidebarMenuBadge>24</SidebarMenuBadge>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>პროდუქტები</SidebarGroupLabel>
          <SidebarGroupAction>
            <Plus /> <span className="sr-only">პროდუქტის დამატება</span>
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<Link href="/products" />}>
                  <FolderKanban /> <span>ყველა პროდუქტის ნახვა</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Sheet>
                  <SheetTrigger render={<SidebarMenuButton />}>
                    <Plus />
                    <span> პროდუქტის დამატება</span>
                  </SheetTrigger>
                  <AddProduct />
                </Sheet>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Sheet>
                  <SheetTrigger render={<SidebarMenuButton />}>
                    <Plus />
                    <span> კატეგორიის დამატება</span>
                  </SheetTrigger>
                  <AddCategory />
                </Sheet>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>მომხმარებლები</SidebarGroupLabel>
          <SidebarGroupAction>
            <Plus /> <span className="sr-only">მომხმარებლის დამატება</span>
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<Link href="/users" />}>
                  <User2 /> <span>ყველა მომხმარებლის ნახვა</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Sheet>
                  <SheetTrigger render={<SidebarMenuButton />}>
                    <Plus />
                    <span> მომხმარებლის დამატება</span>
                  </SheetTrigger>
                  <AddUser />
                </Sheet>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupLabel>შეკვეთები / ტრანზაქციები</SidebarGroupLabel>
          <SidebarGroupAction>
            <Plus /> <span className="sr-only">შეკვეთის დამატება</span>
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<Link href="/payments" />}>
                  <ShoppingBasket /> <span>ყველა ტრანზაქციის ნახვა</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Sheet>
                  <SheetTrigger render={<SidebarMenuButton />}>
                    <Plus />
                    <span> შეკვეთის დამატება</span>
                  </SheetTrigger>
                  <AddOrder />
                </Sheet>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger render={<SidebarMenuButton />}>
                <User2 />
                <span>მარიამი</span>
                <ChevronUp className="ml-auto" />
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="end">
                <DropdownMenuItem>ანგარიში</DropdownMenuItem>
                <DropdownMenuItem>პარამეტრები</DropdownMenuItem>
                <DropdownMenuItem>გასვლა</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
