import type { Genre } from "@/types/genre";

import type { TableColumn } from "../../_components/table/table-component";
import { GenreTableAction } from "./genre-table-action";

export const GenreTableColumns: TableColumn<Genre>[] = [
  {
    label: "No.",
    render: ({ index }) => {
      return <div className="px-2 font-semibold">{index + 1}</div>;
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
      return <GenreTableAction id={item._id} />;
    },
  },
];
