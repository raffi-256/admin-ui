import React from "react";
import AtomCard from "../atoms/AtomCard";
import AtomButton from "../atoms/AtomButton";
import MoleculeFormField from "../molecules/MoleculeFormField";

const OrganismLoginPanel = () => {
  return (
    <AtomCard>
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-teal-600">
          Welcome back
        </h1>

        <p className="mt-2 text-sm text-neutral-400">
          Masuk ke akun kamu untuk melanjutkan.
        </p>
      </div>

      <form className="px-4">
        <MoleculeFormField
          id="email"
          label="Email"
          type="email"
        />

        <MoleculeFormField
          id="password"
          label="Password"
          type="password"
        />

        <AtomButton type="submit" variant="primary">
          Login
        </AtomButton>
      </form>

      <p className="mt-6 text-center text-xs text-neutral-500">
        Dengan login, kamu menyetujui ketentuan layanan kami.
      </p>
    </AtomCard>
  );
};

export default OrganismLoginPanel;