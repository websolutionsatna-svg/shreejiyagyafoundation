import React, { useState } from "react";

/*
  IMAGE PATH
  The image lives in the PUBLIC folder:  public/assets/img/Food Processing Machines Showcase.webp
  Files in `public` are NOT imported - they are used as a string path starting with "/".
  encodeURI() turns the spaces in the file name into %20 so the URL always works.
*/
const IMG = encodeURI("/assets/img/gallery_1.webp");
const IMG1 = encodeURI("/assets/img/gallery_3.webp");
const IMG2 = encodeURI("/assets/img/gallery_2.webp");
const IMG3 = encodeURI("/assets/img/gallery_4.webp");
const IMG4 = encodeURI("/assets/img/Pasta Making.webp");
const IMG5 = encodeURI("/assets/img/gallery_3.webp");

/* ---------- Content (edit names / roles here) ---------- */
// Same image for everyone for now - replace `photo` per member with their own path later.
const team = [
  { name: "Arun Sinha",    role: "Honorary President", photo: IMG },
  { name: "Neha Sinha",    role: "Finance Head",       photo: IMG1 },
  { name: "Sharad Sinha",  role: "Technical Head",     photo: IMG2 },
  { name: "Arbaz Murme",   role: "Senior Developer",   photo: IMG3 },
  { name: "Shaik Meharaj", role: "Project Engineer",   photo: IMG4 },
  { name: "Pooja Patil",   role: "Project Engineer",   photo: IMG5 },
];

const UsersIcon = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
    <path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm7 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 13c-3 0-6 1.5-6 4v2h12v-2c0-2.5-3-4-6-4zm7 .2c2.6.3 5 1.6 5 3.8v2h-4v-2c0-1.5-.4-2.7-1-3.8z" />
  </svg>
);

const initials = (name) =>
  name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

function TeamCard({ member }) {
  const [failed, setFailed] = useState(false);
  return (
    <article className="team__card">
      <div className="team__photo">
        {failed ? (
          <span className="team__initials" aria-hidden="true">{initials(member.name)}</span>
        ) : (
          <img
            src={member.photo}
            alt={`${member.name}, ${member.role}`}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        )}
      </div>
      <div className="team__info">
        <h3>{member.name}</h3>
        <p>{member.role}</p>
      </div>
    </article>
  );
}

export default function TeamSection() {
  return (
    <section className="team">
      <div className="team__container">
        <header className="team__head">
          <span className="team__pill">
            <UsersIcon /> Our Team of Experts
          </span>
          <h2 className="team__title">Our Expert Team</h2>
        </header>

        <div className="team__grid">
          {team.map((m) => (
            <TeamCard key={m.name} member={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
