import { useState, useLayoutEffect, useRef } from "react";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Certificates from "./pages/Certificates";
import CasoParking from "./pages/CasoParking";
import WhatsApp from "./components/WhatsApp";
import { Icon } from "./components/UI";
import { useNavigation } from "./useNavigation";

const options = new URLSearchParams(location.search);
const study = options.has("parking") || location.hash === "#/caso-parking";
document.documentElement.classList.toggle("case", study);
const ids = study
  ? ["resumen", "etl", "olap", "dashboard", "pronostico", "resultados"]
  : ["inicio", "perfil", "habilidades", "proyectos", "certificados"];
const icons = study
  ? ["home", 0, 3, 1, "layers", "award"]
  : ["home", "user", "layers", "folder", "award"];
const pages = [Home, Profile, Skills, Projects, Certificates];
export default function App() {
  const [en, toggleLanguage] = useState(options.get("lang") === "en");
  const [light, toggleTheme] = useState(options.get("mode") === "light");
  const [image, setImage] = useState(null);
  const dialog = useRef(null);
  const t = (es, english) => (en ? english : es);
  const lang = t("es", "en");
  const names = study
    ? t(
        ["Resumen", "ETL", "OLAP", "Power BI", "Pronóstico", "Resultados"],
        ["Overview", "ETL", "OLAP", "Power BI", "Forecast", "Results"],
      )
    : t(
        ["Inicio", "Perfil", "Habilidades", "Proyectos", "Certificados"],
        ["Home", "Profile", "Skills", "Projects", "Certificates"],
      );
  const urlFor = (parking, id) =>
    "?" +
    (parking ? "parking=1&" : "") +
    "lang=" +
    lang +
    "&mode=" +
    (light ? "light" : "dark") +
    "#" +
    id;
  const { active, mobile, navigate } = useNavigation(ids, lang);
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("light", light);
    document.documentElement.lang = lang;
    document.title =
      (study
        ? lang === "es"
          ? "Caso Parking"
          : "Parking Case"
        : "Jersson Fernández") +
      " | " +
      names[active];
  }, [light, lang, active, names]);
  function expand(file, alt) {
    setImage({ file, alt });
    dialog.current.showModal();
  }
  return (
    <div onClick={navigate}>
      <header>
        <div className="bar">
          {study ? (
            <a className="logo" href={urlFor(false, "proyectos")}>
              <span style={{ display: "flex" }}>
                <Icon name="arrow" />
              </span>
              {t("Volver al portafolio", "Back to portfolio")}
            </a>
          ) : (
            <a className="logo" href="#inicio">
              <b>JF</b>Jersson Fernández
            </a>
          )}
          <nav>
            {ids.map((id, i) => (
              <a
                key={id}
                href={"#" + id}
                aria-current={active === i ? "location" : undefined}
              >
                <Icon name={icons[i]} />
                {names[i]}
              </a>
            ))}
          </nav>
          <div className="controls">
            <button
              id="lang"
              aria-label={t("English", "Español")}
              onClick={() => toggleLanguage(!en)}
            >
              {t("EN", "ES")}
            </button>
            <button
              id="theme"
              aria-label={t("Cambiar tema", "Switch theme")}
              onClick={() => toggleTheme(!light)}
            >
              <Icon name={light ? "moon" : "sun"} />
            </button>
            {!study && <WhatsApp t={t} />}
          </div>
        </div>
      </header>
      <main>
        {ids.map((id, i) => {
          const Page = study ? CasoParking : pages[i];
          return (
            <section key={id} id={id} aria-label={names[i]}>
              <Page {...{ t, id, mobile, expand, urlFor }} />
            </section>
          );
        })}
      </main>
      <dialog
        ref={dialog}
        aria-label={image?.alt}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="between">
          <b>{image?.alt}</b>
          <button
            className="btn"
            id="close"
            onClick={() => dialog.current.close()}
          >
            {t("Cerrar", "Close")}
          </button>
        </div>
        {image && (
          <img
            src={import.meta.env.BASE_URL + "assets/" + image.file}
            alt={image.alt}
          />
        )}
      </dialog>
    </div>
  );
}
