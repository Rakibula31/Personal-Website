import { World } from "@/components/World";
import { profile, stops } from "@/content/stops";

export default function Home() {
  return (
    <>
      <World />
      {/* Same content as the interactive stops, as plain HTML for crawlers, screen readers and no-JS. */}
      <main className="sr-only">
        <h1>{profile.name}</h1>
        <p>
          Mathematics and Computing at Georgia Tech (May 2028), from Queens, New York. Incoming Software Engineering
          Intern at Capital One (Summer 2027); previously Software Engineering Intern at IBM and an undergraduate
          researcher and CS teaching assistant at the University at Buffalo.
        </p>
        {stops.slice(1).map((s) => (
          <section key={s.id}>
            <h2>{s.label}</h2>
            {s.entries.map((e) => (
              <article key={e.title}>
                <h3>{e.title}</h3>
                <p>{e.subtitle} · {e.meta}</p>
                {e.sections.map((sec) => (
                  <p key={sec.heading}><strong>{sec.heading}.</strong> {sec.body}</p>
                ))}
              </article>
            ))}
          </section>
        ))}
        <p><a href={profile.resume}>Résumé (PDF)</a> · <a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a></p>
      </main>
    </>
  );
}
