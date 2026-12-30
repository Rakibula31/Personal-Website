import { World } from "@/components/World";
import { profile, stops } from "@/content/stops";
import { bio, cooking, coursework, hiking } from "@/content/about";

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
        {stops.slice(1, 3).map((s) => (
          <section key={s.id} id={s.id}>
            <h2>{s.label} · {s.place}</h2>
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
        <section id="about">
          <h2>About Me · Jackson Heights – 74th St</h2>
          <p>{bio}</p>
          <h3>Coursework</h3>
          {coursework.map((g) => (
            <div key={g.heading}>
              <h4>{g.heading}</h4>
              <ul>{g.courses.map((c) => <li key={c.title}>{c.code ? `${c.code} · ` : ""}{c.title}{c.note ? `. ${c.note}` : ""}</li>)}</ul>
            </div>
          ))}
          <h3>Hiking</h3>
          <ul>{hiking.map((h) => <li key={h.title}>{h.title}{h.place ? `, ${h.place}` : ""}</li>)}</ul>
          <h3>Cooking</h3>
          {cooking.map((c) => (c.src ? <p key={c.src}>{c.alt ?? c.title}: {c.src}</p> : null))}
        </section>
        <section id="contact">
          <h2>Contact · Long Island City – Gantry Plaza</h2>
          <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p>
        </section>
        <p><a href={profile.resume}>Résumé (PDF)</a> · <a href={profile.github}>GitHub</a> · <a href={profile.linkedin}>LinkedIn</a></p>
      </main>
    </>
  );
}
