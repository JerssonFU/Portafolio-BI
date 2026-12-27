import { useState } from "react";
import { Icon, Zoom } from "../components/UI";
export default function Certificates({ t, expand }) {
  const [cert, choose] = useState(0);
  const items = [
    [
      1,
      "Power BI Intensivo",
      "IDAT",
      t("32 horas académicas", "32 academic hours"),
    ],
    [
      5,
      "Especialista en Excel",
      "IDAT",
      t("72 horas académicas", "72 academic hours"),
    ],
    [
      2,
      "Tablas dinámicas empresariales",
      "CAMCOP",
      t(
        "Aplicación empresarial de tablas dinámicas",
        "Pivot tables for business",
      ),
    ],
    [
      3,
      "Power BI DAX",
      "Udemy",
      t(
        "Funciones DAX para análisis y modelado",
        "DAX functions for analysis and modeling",
      ),
    ],
  ];

  const [n, name, issuer, detail] = items[cert],
    file = "cert" + n + ".png";
  return (
    <>
      <h1>{t("Certificados técnicos", "Technical certificates")}</h1>
      <div className="viewer">
        <div>
          <Zoom {...{ file, alt: name, t, expand }} />
          <div className="gallery">
            {items.map(([k, title], i) => (
              <button
                key={k}
                onClick={() => choose(i)}
                aria-current={i === cert ? "true" : undefined}
              >
                <img
                  src={import.meta.env.BASE_URL + "assets/cert" + k + ".png"}
                  alt={title}
                />
              </button>
            ))}
          </div>
        </div>
        <article>
          <div className="between">
            <small>0{cert + 1} / 04</small>
            <div className="controls">
              <button
                onClick={() => choose((cert + 3) % 4)}
                aria-label={t("Anterior", "Previous")}
              >
                <span style={{ display: "flex", transform: "rotate(180deg)" }}>
                  <Icon name="arrow" />
                </span>
              </button>
              <button
                onClick={() => choose((cert + 1) % 4)}
                aria-label={t("Siguiente", "Next")}
              >
                <Icon name="arrow" />
              </button>
            </div>
          </div>
          <span className="emblem seal">
            <Icon name="award" />
          </span>
          <h2>{name}</h2>
          <b className="blue">{issuer}</b>
          <p>{detail}</p>
          <div className="flex">
            <button className="btn primary" onClick={() => expand(file, name)}>
              {t("Ampliar", "Enlarge")} <Icon name="out" />
            </button>
            <a
              className="btn"
              href={import.meta.env.BASE_URL + "pdf/Cert" + n + ".pdf"}
              download={name + ".pdf"}
            >
              <Icon name="down" /> {t("Descargar PDF", "Download PDF")}
            </a>
          </div>
        </article>
      </div>
    </>
  );
}
