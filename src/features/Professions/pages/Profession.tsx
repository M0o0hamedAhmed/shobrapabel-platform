import type { PropsWithChildren } from "react";
import type { NewProfession } from "../../../types/Profession";

function Profession({ name, description, skills, salary, location, children }: PropsWithChildren<NewProfession>) {
  return (
    <article className="profession-card">
      <header className="profession-card__header">
        <span className="profession-card__icon" aria-hidden="true">💼</span>
        <h2 className="profession-card__name">{name}</h2>
      </header>

      <p className="profession-card__description">{description}</p>

      <ul className="profession-card__skills" aria-label="المهارات">
        {skills.map((skill) => (
          <li className="profession-card__skill" key={skill}>
            {skill}
          </li>
        ))}
      </ul>

      <dl className="profession-card__meta">
        <div>
          <dt>الراتب</dt>
          <dd>
            {salary.toLocaleString("ar-EG")} <small>ر.س</small>
          </dd>
        </div>
        <div>
          <dt>المكان</dt>
          <dd>{location}</dd>
        </div>
      </dl>

      {children && <div className="profession-card__extra">{children}</div>}
    </article>
  );
}

export default Profession;
