import React, { type ReactNode } from "react";

type Props = {
  children: ReactNode;
  title: string;
};

export default function Card({ children, title }: Props) {
  return (
    <div className="p-2 rounded-md bg-zinc-200 shadow-md">
      <h2 className="text-xl font-semibold">{title}</h2>
      <div>{children}</div>
    </div>
  );
}
