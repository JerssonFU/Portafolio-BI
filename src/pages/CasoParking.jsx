import { useState } from "react";
import { Icon, List, Zoom } from "../components/UI";
import content from "../data/parking.json";
import { report } from "../data/report";
function Detail({ title, mobile, children, id, heading }) {
  const Heading = heading;
  const [open, toggle] = useState(false);
  if (!mobile)
    return (
      <article>
        <Heading>{title}</Heading>
        {children}
      </article>
    );
  return (
    <article className="caseFold">
      <button
        className="fold"
        aria-controls={id}
        aria-expanded={open}
        onClick={() => toggle(!open)}
      >
        {title}
      </button>
      <div id={id} hidden={!open}>
        {children}
      </div>
    </article>
  );
}
export default function CasoParking({ id, t, mobile, expand }) {
  const c = t(content.es, content.en);
  const stats = (
    <div className="kpis">
      {c.kpis.map((k) => (
        <div key={k.label}>
          <b>{k.value}</b>
          <small>{k.label}</small>
        </div>
      ))}
    </div>
  );
  const zoom = (file, alt) => <Zoom {...{ file, alt, expand, t }} />;
  let body;
  switch (id) {
    case "resumen":
      return (
        <>
          <h1>{c.title}</h1>
          <div className="pair">
            <div>
              <small>
                {c.projectMeta[0]} · {c.projectMeta[1]}
              </small>
              <h2 className="etc">
                {t(
                  "Inteligencia de negocios para la gestión de estacionamientos",
                  "Business intelligence for parking management",
                )}
              </h2>
              <p>{c.description}</p>
              <div className="flex">
                <a href="#dashboard" className="btn primary">
                  {c.buttonDashboard} <Icon name="arrow" />
                </a>
                <a href="#etl" className="btn">
                  {c.buttonETL}
                </a>
              </div>
              {stats}
            </div>
            <Detail
              id="objectives"
              title={c.objectivesTitle}
              mobile={mobile}
              heading="h3"
            >
              <List items={c.objectives} />
            </Detail>
          </div>
        </>
      );
    case "etl":
      return (
        <>
          <h2>{c.etlTitle}</h2>
          <p>{c.etlDescription}</p>
          <div className="pair">
            {c.etlItems.map((e) => (
              <article key={e.tag}>
                <h3>{e.title}</h3>
                <code>{e.tag.replace("→", "->")}</code>
                <p>{e.description}</p>
              </article>
            ))}
          </div>
        </>
      );
    case "olap":
      body = (
        <>
          <h2>{c.olapTitle}</h2>
          <p>{c.olapDescription}</p>
          {zoom("cubo_olapv2.jpg", c.olapAlt)}
        </>
      );
      break;
    case "dashboard":
      body = (
        <>
          <h2>{c.powerBiTitle}</h2>
          <p>{c.powerBiDescription}</p>
          <div className="flex">
            <a
              className="btn primary"
              href={report}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("Abrir en Power BI", "Open in Power BI")} <Icon name="out" />
            </a>
            <small>
              {t(
                "El informe interactivo requiere internet.",
                "The interactive report requires internet access.",
              )}
            </small>
          </div>
          <iframe
            title={c.dashboardTitle}
            loading="lazy"
            src={report}
            allowFullScreen
          />
        </>
      );
      break;
    case "pronostico":
      body = (
        <>
          <h2>{c.sarimaxTitle}</h2>
          <p>{c.sarimaxDescription}</p>
          <div className="split">
            <article>
              {zoom("sarimax_forecast.webp", c.sarimaxAlt)}
              <p>
                {t(
                  "La línea naranja representa la estimación de 2018. La franja muestra el intervalo de confianza, que se amplía a medida que avanza el año.",
                  "The orange line shows the 2018 estimate. The shaded confidence interval widens over the year.",
                )}
              </p>
            </article>
            {zoom("provent.webp", c.projectionAlt)}
          </div>
        </>
      );
      break;
    case "resultados":
      body = (
        <>
          <h2>{c.finalTitle}</h2>
          {stats}
          <div className="pair">
            <article>
              <h2>{c.resultsTitle}</h2>
              <List items={c.results} />
            </article>
            <Detail
              id="conclusion"
              title={c.conclusionTitle}
              heading="h2"
              mobile={mobile}
            >
              <p>{c.conclusion}</p>
              <p>
                {t(
                  "El pronóstico alcanzó su máximo en octubre de 2018, con S/ 428,46 millones. La cifra es una estimación del modelo.",
                  "Forecast revenue peaked in October 2018 at S/ 428.46 million. This figure is a model estimate.",
                )}
              </p>
            </Detail>
          </div>
        </>
      );
      break;
  }
  return (
    <>
      {body}
      <a className="link etc" href="#resumen">
        {c.backToSummary.replace("←", "")}
      </a>
    </>
  );
}
