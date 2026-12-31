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
  ChevronDown,
  FolderKanban,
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
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from "./ui/sidebar";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Sheet, SheetTrigger } from "./ui/sheet";
import EditUser from "./EditUser";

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
                  <FolderKanban /> ყველა პროდუქტის ნახვა
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Sheet>
                  <SheetTrigger render={<SidebarMenuButton />}>
                    <Plus />
                    პროდუქტის დამატება
                  </SheetTrigger>
                  <EditUser />
                </Sheet>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {/* Collapsible */}
        <Collapsible>
          <SidebarGroup>
            <SidebarGroupLabel
              render={<CollapsibleTrigger />}
              className="group/trigger"
            >
              ჩაკეცვადი ჯგუფი
              <ChevronDown className="ml-auto transition-transform group-data-panel-open/trigger:rotate-180" />
            </SidebarGroupLabel>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton render={<Link href="/#" />}>
                      <FolderKanban /> ყველა პროდუქტის ნახვა
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton render={<Link href="/#" />}>
                      <Plus /> პროდუქტის დამატება
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </SidebarGroup>
        </Collapsible>
        {/* Nested */}
        <SidebarGroup>
          <SidebarGroupLabel>ქვემენიუ</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton render={<Link href="/#" />}>
                  <FolderKanban /> ყველა პროდუქტის ნახვა
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      render={<Link href="#" />}
                      className="h-auto min-h-7 py-1 leading-snug"
                    >
                      <Plus /> პროდუქტის დამატება
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton
                      render={<Link href="#" />}
                      className="h-auto min-h-7 py-1 leading-snug"
                    >
                      <Plus /> კატეგორიის დამატება
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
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
