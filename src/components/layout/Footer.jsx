// import PropTypes from "prop-types";
import { Typography } from "@material-tailwind/react";

export function Footer({ routes }) {
  return (
    <footer className="w-full py-4 border-t border-line">
      <div className="flex w-full flex-wrap items-center justify-center gap-6 px-2 py-5 md:justify-between">
        <Typography variant="small" className="text-xs md:text-sm font-normal text-inherit">
          Vault Finance · Controle Financeiro
        </Typography>

        {/* <ul className="hidden md:flex items-center gap-4">
          {routes.map(({ name, path }) => (
            <li key={name}>
              <Typography
                as="a"
                href={path}
                target="_blank"
                rel="noopener noreferrer"
                variant="small"
                className="py-0.5 px-1 font-normal text-ink-muted transition-colors hover:text-accent"
              >
                {name}
              </Typography>
            </li>
          ))}
        </ul> */}
      </div>
    </footer>
  );
}

// Footer.defaultProps = {
//   routes: [
//     { name: "Termos de Uso", path: "" },
//     { name: "Política de Privacidade", path: "" },
//   ],
// };

// Footer.propTypes = {
//   routes: PropTypes.arrayOf(PropTypes.object),
// };
