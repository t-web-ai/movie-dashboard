import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Talent } from "@/types/talent";

import type { TableColumn } from "../../_components/table/table-component";
import { TalentTableAction } from "./talent-table-action";

export function renderTalentTableColumns(fileLocation?: string): TableColumn<Talent>[] {
  return [
    {
      label: "No.",
      render: ({ index }) => {
        return <div className="px-2 font-semibold">{index + 1}</div>;
      },
    },
    {
      label: "Image",
      render: ({ item }) => {
        const avatarText = item.name.charAt(0).toUpperCase();
        const fileSource = item?.image?.file ? `${fileLocation}/${item.image.file}` : undefined;

        return (
          <Avatar className="h-12 w-12 overflow-hidden">
            <AvatarImage alt={item.name} src={fileSource} />
            <AvatarFallback className="text-2xl">{avatarText}</AvatarFallback>
          </Avatar>
        );
      },
    },
    {
      label: "Name",
      render: ({ item }) => {
        return <div>{item.name}</div>;
      },
    },
    {
      label: "Created At",
      render({ item }) {
        if (!item?.createdAt) return "-";
        return (
          <div className="capitalize">
            {new Date(item.createdAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </div>
        );
      },
    },
    {
      label: "Actions",
      render({ item }) {
        if (!item._id) return null;
        return <TalentTableAction id={item._id} />;
      },
    },
  ];
}
