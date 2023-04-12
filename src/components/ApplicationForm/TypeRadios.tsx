import { FormSchema } from "@/components/ApplicationForm/ApplicationForm";
import { UseFormReturn } from "react-hook-form";

const TypeRadios = ({ form }: { form: UseFormReturn<FormSchema, any> }) => {
  return (
    <>
      <div>
        <input
          type="radio"
          {...form.register("financeType")}
          id="ventureLeasing"
          value={"ventureLeasing"}
        />
        <label htmlFor="ventureLeasing">Venture Leasing</label>
      </div>
      <div>
        <input
          type="radio"
          {...form.register("financeType")}
          id="middleMarket"
          value={"middleMarket"}
        />
        <label htmlFor="middleMarket">Middle Market</label>
      </div>
      <div>
        <input
          type="radio"
          {...form.register("financeType")}
          id="upperMiddleMarket"
          value={"upperMiddleMarket"}
        />
        <label htmlFor="upperMiddleMarket">Upper Middle Market</label>
      </div>
      <div>
        <input
          type="radio"
          {...form.register("financeType")}
          id="largeTicket"
          value={"largeTicket"}
        />
        <label htmlFor="largeTicket">Large Ticket</label>
      </div>
    </>
  );
};

export default TypeRadios;
