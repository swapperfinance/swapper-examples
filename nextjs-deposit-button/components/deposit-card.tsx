"use client";

import { useState } from "react";
import { AddressField } from "./address-field";
import { DepositButton } from "./deposit-button";

export function DepositCard() {
  const [address, setAddress] = useState<string>();

  return (
    <div className="card deposit-card">
      <h2>Add funds</h2>
      <AddressField onChange={setAddress} />
      <DepositButton address={address} />
    </div>
  );
}
