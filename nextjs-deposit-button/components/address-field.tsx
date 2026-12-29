"use client";

import { useState } from "react";
import { isAddress, zeroAddress } from "viem";

// The widget sends the money to whatever address it gets, so check it here.
// isAddress() also catches typos, through the mix of upper and lower case.
const isReceiver = (value: string) => isAddress(value) && value !== zeroAddress;

/**
 * Stands in for your own account system: in a real app the receiving address
 * comes from the signed-in user, not from a text field.
 */
export function AddressField({
  onChange,
}: {
  onChange: (address: string | undefined) => void;
}) {
  const [value, setValue] = useState("");
  const invalid = value !== "" && !isReceiver(value);

  return (
    <div className="field">
      <label htmlFor="address">Your wallet address on Base</label>
      <input
        id="address"
        placeholder="0x…"
        autoComplete="off"
        spellCheck={false}
        value={value}
        aria-invalid={invalid}
        aria-describedby="address-hint"
        onChange={(event) => {
          const next = event.target.value.trim();
          setValue(next);
          onChange(isReceiver(next) ? next : undefined);
        }}
      />
      <p id="address-hint" className={invalid ? "hint error" : "hint"}>
        {invalid
          ? "This address is not complete or has a typo."
          : "The deposit goes to this address. Use one you control."}
      </p>
    </div>
  );
}
