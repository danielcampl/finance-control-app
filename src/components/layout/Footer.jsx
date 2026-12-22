import { Typography } from "@material-tailwind/react";

export function Footer() {
  return (
    <footer className="w-full py-4 border-t border-line">
      <div className="flex w-full flex-wrap items-center justify-center gap-6 px-2 py-5 md:justify-between">
        <Typography variant="small" className="text-xs md:text-sm font-normal text-inherit">
          Vault Finance · Controle Financeiro
        </Typography>
      </div>
    </footer>
  );
}
