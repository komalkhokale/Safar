import React from "react";

type ButtonProps = {
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
};

export default function Button({ size = "md", children }: ButtonProps) {
  return (
    <button className={`btn btn-primary btn-${size}`}>
      {children}
    </button>
  );
}