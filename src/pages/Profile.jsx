import { useState } from "react";
import { Icon, List } from "../components/UI";
import { experience } from "../data/profile";
export default function Profile({ t, mobile }) {
  const [open, setOpen] = useState(false);
  const jobs = experience(t);
  const limit = mobile ? (innerHeight <= 700 ? 1 : 2) : jobs.length;
  return (
    <>
      <h1>{t("Perfil profesional", "Professional profile")}</h1>
      <div className="split">
        <article>
          <h2>
            <span className="emblem">
              <Icon name="5" />
            </span>
            PyPSoft
          </h2>
          <p className="blue">
            {t(
              "Practicante preprofesional de Sistemas · Sep – Dic 2026",
              "Systems intern · Sep – Dec 2026",
            )}
          </p>
          <List items={jobs.slice(0, limit)} />
          {mobile && (
            <>
              <div hidden={!open} id="experienceBody">
                <List items={jobs.slice(limit)} />
              </div>
              <button
                className="fold more"
                aria-controls="experienceBody"
                aria-expanded={open}
                onClick={() => setOpen(!open)}
              >
                {open
                  ? t("Ver menos", "Show less")
                  : t("Ver más funciones", "Show more responsibilities")}
              </button>
            </>
          )}
        </article>
        <div className="stack">
          <article>
            <h3>
              <Icon name="6" />
              {t("Formación académica", "Education")}
            </h3>
            <p>
              {t(
                "Ingeniería de Sistemas e Informática",
                "Systems and Computer Engineering",
              )}
              <br />
              Universidad Tecnológica del Perú
            </p>
            <small>
              {t(
                "Egresado · Mar 2021 – Dic 2026",
                "Graduate · Mar 2021 – Dec 2026",
              )}
            </small>
          </article>
          <article>
            <h3>
              <Icon name="7" />
              {t("Idiomas", "Languages")}
            </h3>
            <p>
              {t(
                "Español nativo · Inglés intermedio (PUCP)",
                "Native Spanish · Intermediate English (PUCP)",
              )}
              <br />
              {t("Diploma de portugués", "Portuguese diploma")} · CCLP, 2024
            </p>
          </article>
        </div>
      </div>
    </>
  );
}
