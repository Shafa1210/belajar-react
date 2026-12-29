import React from "react";

function Input(props) {
  const {
    id,
    variant,
    backgroundColor,
    border,
    className = "",
    ...rest
  } = props;

  const styleClasses =
    variant ??
    `${backgroundColor ?? "bg-special-mainBg"} ${border ?? "border border-gray-03"}`;

  return (
    <input
      className={`py-3 pl-4 text-sm rounded-md w-full ${styleClasses} ${className} focus:border-black focus:outline-none text-gray-01`.trim()}
      id={id}
      {...rest}
    />
  );
}

export default Input;