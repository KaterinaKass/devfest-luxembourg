import { useText } from "../lang.js";
import { venueChamberOfCommerce } from "../images.js";
import { COLORS } from "../data/colors.js";

export function Venue() {
  const text = useText().venue;
  return (
    <section
      className="py-14 md:py-24"
      style={{
        background: "#fff",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div
            className="relative rounded-3xl overflow-hidden shadow-2xl"
            style={{
              aspectRatio: "4/3",
            }}
          >
            <img
              src={venueChamberOfCommerce}
              alt="Chamber of Commerce Luxembourg"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div
              className="absolute bottom-0 left-0 right-0 p-6"
              style={{
                background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
              }}
            >
              <p className="text-white font-bold">Chamber of Commerce</p>
              <p className="text-white/70 text-sm">Kirchberg, Luxembourg City</p>
            </div>
          </div>
          <div>
            <span
              className="inline-block text-sm font-bold px-3 py-1 rounded-full mb-4"
              style={{
                background: "#fce8e6",
                color: "#d93025",
              }}
            >
              {text.badge}
            </span>
            <h2
              className="venue-heading text-4xl sm:text-5xl font-black mb-5 leading-tight"
              style={{
                color: "#1a1a1a",
                letterSpacing: "-0.02em",
              }}
            >
              {"Chamber of "}
              <br className="venue-br" />
              <span
                style={{
                  color: COLORS.yellow,
                }}
              >
                Commerce
              </span>
            </h2>
            <p
              className="text-base leading-relaxed mb-8"
              style={{
                color: COLORS.darkgray,
              }}
            >
              {text.description}
            </p>
            <div className="space-y-4">
              {[
                {
                  icon: "location_on",
                  label: text.address,
                  val: "7, rue Alcide de Gasperi, L-1615 Luxembourg-Kirchberg",
                },
                {
                  icon: "directions_bus",
                  label: text.transport,
                  val: text.transportVal,
                },
                {
                  icon: "local_parking",
                  label: text.parking,
                  val: text.parkingVal,
                },
              ].map(({ icon, label, val }) => (
                <div key={label} className="flex items-start gap-3">
                  <span
                    className="material-icons shrink-0 text-xl"
                    style={{
                      color: COLORS.yellow,
                    }}
                  >
                    {icon}
                  </span>
                  <div>
                    <span
                      className="text-xs font-bold uppercase tracking-wider block"
                      style={{
                        color: COLORS.darkgray,
                      }}
                    >
                      {label}
                    </span>
                    <span
                      className="text-sm"
                      style={{
                        color: "#1a1a1a",
                      }}
                    >
                      {val}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
