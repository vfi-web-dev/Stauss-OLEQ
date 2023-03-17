import React from "react";

const RadioGroup = ({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) => {
  return (
    <fieldset className="mt-4">
      <legend className="sr-only">{label}</legend>
      <div className="space-y-2">{children}</div>
    </fieldset>
  );
};
export default RadioGroup;
