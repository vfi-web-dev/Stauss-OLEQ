import DealsTable from "@/components/AdminDashboard/DealsTable";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import InputGroup from "@/components/ui/InputGroup";
import { RouterOutputs } from "@/utils/api";
import { api } from "@/utils/api";
import React from "react";
import clsx from "clsx";
import { SearchIcon } from "lucide-react";
import Loader from "@/components/ui/Loader";

export type DealForTable = RouterOutputs["admin"]["deals"]["search"][number];

export default function AdminDashboard() {
  const [query, setQuery] = React.useState("");
  const dealsQ = api.admin.deals.search.useQuery(
    {
      query,
    },
    {
      refetchOnWindowFocus: true,
    },
  );

  return (
    <div>
      <DealSearchForm setQuery={setQuery} />
      {dealsQ.data && <DealsTable data={dealsQ.data} />}
      {dealsQ.isFetching && !dealsQ.data && <Loader />}
    </div>
  );
}

const DealSearchForm = ({
  setQuery,
}: {
  setQuery: (query: string) => void;
}) => {
  const formSchema = z.object({
    query: z.string(),
  });

  type TFormSchema = z.infer<typeof formSchema>;

  const form = useForm<TFormSchema>({
    resolver: zodResolver(formSchema),
  });

  const errors = form.formState.errors;

  const onSubmit = (data: TFormSchema) => {
    setQuery(data.query);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className={clsx(["pb-4"])}>
      <h2>Search</h2>
      <div className={clsx(["flex", "w-full"])}>
        <div className={clsx(["flex-1"])}>
          <InputGroup
            error={errors?.query}
            label=""
            {...form.register("query")}
          />
        </div>
        <button className={clsx(["pl-3"])}>
          <SearchIcon />
        </button>
      </div>
    </form>
  );
};
