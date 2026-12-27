import { useState } from "react";
import { Icon, Tags } from "../components/UI";
import { skills, tech } from "../data/profile";
export default function Skills({ t, mobile }) {
  const [chosen, select] = useState(() => (innerHeight <= 700 ? -1 : 0));
  return (
    <>
      <h1>{t("Habilidades técnicas", "Technical skills")}</h1>
      <div className="skills">
        {skills(t).map(([title, detail], i) => {
          const heading = (
            <>
              <span className="emblem">
                <Icon name={i} />
              </span>
              {title}
            </>
          );
          const body = (
            <>
              <p>{detail}</p>
              <Tags
                items={
                  i === 2 ? t(["Excel", "Tablas dinámicas"], tech[i]) : tech[i]
                }
              />
            </>
          );
          const active = chosen === i;
          return (
            <article className="skill" key={i}>
              <h3>
                {mobile ? (
                  <button
                    className="fold"
                    aria-expanded={active}
                    aria-controls={"skill" + i}
                    onClick={() => select(active ? -1 : i)}
                  >
                    {heading}
                  </button>
                ) : (
                  heading
                )}
              </h3>
              {mobile ? (
                <div className="skillBody" id={"skill" + i} hidden={!active}>
                  {body}
                </div>
              ) : (
                body
              )}
            </article>
          );
        })}
      </div>
      <a className="btn etc" href="#certificados">
        {t("Ver certificados", "View certificates")} <Icon name="arrow" />
      </a>
    </>
  );
}
