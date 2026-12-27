import { Tags, Icon } from "../components/UI";
export default function Projects({ t, urlFor }) {
  return (
    <>
      <h1>{t("Proyectos", "Projects")}</h1>
      <article className="parking">
        <div>
          <small>
            UTP · {t("Proyecto académico grupal", "Group academic project")} ·
            2025
          </small>
          <h2>{t("Caso Parking", "Parking Case")}</h2>
          <p>
            {t(
              "Analizamos visitas, horarios e ingresos de estacionamientos. Con un almacén de datos y cuatro páginas en Power BI, segmentamos a los clientes y proyectamos los ingresos a 12 meses.",
              "We analyzed parking visits, peak hours and revenue. Using a data warehouse and four Power BI pages, we segmented customers and forecast revenue for 12 months.",
            )}
          </p>
          <Tags items={["SQL Server", "T-SQL", "Power BI", "Python"]} />
          <a
            className="btn primary"
            href={urlFor(true, "resumen")}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("Explorar más", "Explore more")} <Icon name="out" />
          </a>
        </div>
        <div className="plan">
          <img src={import.meta.env.BASE_URL + "parking.svg"} alt="" />
        </div>
      </article>
      <div className="emptyset">
        {[2, 3, 4].map((i) => (
          <article key={i}>
            <b>
              {t("Proyecto", "Project")} 0{i}
            </b>
            <small>
              <Icon name="8" /> {t("No disponible", "Unavailable")}
            </small>
          </article>
        ))}
      </div>
    </>
  );
}
