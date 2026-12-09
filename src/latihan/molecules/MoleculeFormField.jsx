import React from "react";
import AtomLabel from "../atoms/AtomLabel";
import AtomInput from "../atoms/AtomInput";

const MoleculeFormField = ({ id, label, type = "text" }) => {
  return (
    <div className="mb-5">
      <AtomLabel
        htmlFor={id}
        className="block text-sm mb-1"
      >
        {label}
      </AtomLabel>

      <AtomInput
        id={id}
        name={id}
        type={type}
        className="w-full max-w-[170px]"
      />
    </div>
  );
};

export default MoleculeFormField;