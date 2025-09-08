import { FormEventHandler, HTMLInputTypeAttribute } from "react";
import { FancyInputScaffold } from "./FancyInputScaffold.js";

export function FancyInputBox({
  type = "text",
  name,
  support,
  id,
  placeholder,
  className = "",
  value,
  onInput
}: {
  className?: string,
  type?: HTMLInputTypeAttribute,
  name?: string,
  support?: string,
  id?: string,
  placeholder?: string,
  value?: string | number | readonly string[],
  onInput?: FormEventHandler<HTMLInputElement>,
}) {
  return <FancyInputScaffold className={className} name={name} support={support}>
    <input type={type} name={name} id={id} placeholder={placeholder} value={value} onInput={onInput} />
  </FancyInputScaffold>;
}