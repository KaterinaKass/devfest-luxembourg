import { ORGANIZERS } from "../data/organizers.js";
import { COLORS } from "../data/colors.js";
import { OrganizerCard } from "./OrganizerCard.jsx";

export function Organizers() {
  const organizers = ORGANIZERS;
  return (
    <section
      id="organizers"
      className="py-24"
      style={{
        background: "#fff",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-left sm:text-center mb-14">
          <span
            className="inline-block text-sm font-bold px-3 py-1 rounded-full mb-4"
            style={{
              background: "#e8f0fe",
              color: COLORS.blue,
            }}
          >
            Team
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black mb-4"
            style={{
              color: "#1a1a1a",
              letterSpacing: "-0.02em",
            }}
          >
            {"Meet the "}
            <span
              style={{
                color: COLORS.blue,
              }}
            >
              organizers
            </span>
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-8 gap-y-12 mb-12">
          {organizers.map((item) => (
            <OrganizerCard key={item.name} org={item} />
          ))}
        </div>
        <div className="flex justify-center gap-x-24 flex-wrap gap-y-12">
          {[].map((item) => (
            <div
              key={item.name}
              style={{
                width: 160,
              }}
            >
              <OrganizerCard org={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
