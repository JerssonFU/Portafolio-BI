import { useState } from "react";
import { Icon } from "../components/UI";
const values = [
  344562282.82, 353375654.25, 372558891.61, 353610349.35, 348126145.07,
  361641057.75, 376573146.84, 393648018.27, 412652241.45, 428464233.6,
  418719725.8, 419216039.41,
];
export default function Home({ t, urlFor, mobile }) {
  const [month, pick] = useState(9),
    [open, toggle] = useState(false);
  const monthName = (i) =>
    new Date(2018, i, 1)
      .toLocaleString(t("es-PE", "en-US"), { month: "short" })
      .replace(".", "");
  const title = (
    <>
      <small>{t("Proyecto destacado", "Featured project")} · UTP</small>
      <h2>{t("Caso Parking", "Parking Case")}</h2>
    </>
  );
  const chart = (
    <>
      <p>
        {t(
          "¿Cuánto podrían facturar los estacionamientos cada mes? Usamos el historial de ventas para estimar los ingresos de 2018.",
          "How much could the parking facilities earn each month? We used historical sales to estimate revenue for 2018.",
        )}
      </p>
      <b>{t("Ingresos proyectados", "Forecast revenue")} · 2018</b>
      <div className="plot">
        <div className="axis">
          <span>450</span>
          <span>300</span>
          <span>150</span>
          <span>0</span>
        </div>
        <div className="bars">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} style={{ bottom: (i * 100) / 3 + "%" }} />
          ))}
          {values.map((v, i) => (
            <button
              key={i}
              className={i === month ? "active" : ""}
              onFocus={() => pick(i)}
              onMouseEnter={() => pick(i)}
              onClick={() => pick(i)}
              aria-label={monthName(i) + " S/ " + v}
            >
              <b style={{ height: v / 4500000 + "%" }} />
              <span>{monthName(i)[0].toUpperCase()}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="between caption">
        {t("Millones de soles", "Millions of soles")}
        <output>
          {monthName(month)} · S/ {(values[month] / 1e6).toFixed(2)} M
        </output>
      </div>
      <div className="between">
        <small>SQL Server · Power BI · Python</small>
        <a
          className="link"
          href={urlFor(true, "pronostico")}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("Ver pronóstico", "View forecast")} <Icon name="arrow" />
        </a>
      </div>
    </>
  );
  return (
    <div className="hero">
      <div>
        <h1>
          Jersson
          <br />
          Fernández
        </h1>
        <div className="role">
          {t(
            "Análisis de datos y Business Intelligence",
            "Data Analytics & Business Intelligence",
          )}
        </div>
        <p className="intro">
          {t(
            "Egresado de Ingeniería de Sistemas e Informática de la UTP. En PyPSoft automaticé la extracción de datos y las pruebas de software con Python. Trabajo con SQL, Power BI y Excel.",
            "Systems and Computer Engineering graduate from UTP. At PyPSoft, I automated data extraction and software testing with Python. I work with SQL, Power BI and Excel.",
          )}
        </p>
        <div className="available">
          {t("Disponible para prácticas", "Available for internships")}
        </div>
        <div className="flex">
          <a className="btn primary" href="#proyectos">
            {t("Ver proyecto", "View project")} <Icon name="arrow" />
          </a>
          <a
            className="btn"
            href={
              import.meta.env.BASE_URL + "CV_Jersson_Fernandez_Datos_2027.pdf"
            }
            download="CV_Jersson_Fernandez_Datos_2027.pdf"
          >
            <Icon name="down" /> {t("Descargar CV", "Download CV")}
          </a>
        </div>
        <div className="contact">
          <span>
            <Icon name="pin" /> {t("Lima, Perú", "Lima, Peru")}
          </span>
          <a href="mailto:jersson.fu@outlook.com">
            <Icon name="mail" /> jersson.fu@outlook.com
          </a>
          <a
            href="https://www.linkedin.com/in/jerssonfernandez"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="in" /> LinkedIn
          </a>
        </div>
      </div>
      <article className="feature">
        {mobile ? (
          <>
            <button
              className="fold"
              aria-expanded={open}
              aria-controls="chartBody"
              onClick={() => toggle(!open)}
            >
              <span>{title}</span>
            </button>
            <div hidden={!open} id="chartBody" className="featureBody">
              {chart}
            </div>
          </>
        ) : (
          <>
            {title}
            {chart}
          </>
        )}
      </article>
    </div>
  );
}
