import useQuery from "@/hooks/useQuery";
import { api } from "@/utils/api";
import clsx from "clsx";
import dt from "date-and-time";
import React from "react";

export default function NotesList() {
  const dealId = useQuery("dealId");

  const { data: notes } = api.admin.deals.getNotes.useQuery(
    { dealId: dealId },
    { enabled: !!dealId },
  );

  return (
    <div className={clsx(["pt-6"])}>
      {notes?.map((note) => (
        <div key={note.id} className={clsx(["py-2"])}>
          <div className={clsx(["flex"])}>
            <h4 className={clsx(["font-semibold", "text-lg"])}>
              {dt.format(note.createdAt, "MMM D, YYYY")} -{" "}
              <span className={clsx(["text-sm", "italic"])}>
                {note.firstName} {note.lastName}
              </span>
            </h4>
          </div>
          <p className={clsx(["py-3"])}>{note.note}</p>
        </div>
      ))}
    </div>
  );
}
