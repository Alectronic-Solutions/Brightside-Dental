import Image from "next/image";
import Link from "next/link";
import { IMAGES } from "@/lib/images";

export function People() {
  const { drChen, mariaReyes, jordanTran } = IMAGES.team;
  return (
    <section className="bg-white section-y">
      <div className="container-page">
        <h2 className="max-w-[16ch] text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold">The same three faces every time</h2>
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <Person className="sm:col-span-2 lg:col-span-1" image={drChen} name="Dr. Angela Chen" role="Dentist" note="Calls you herself the evening after a big procedure." />
          <Person image={mariaReyes} name="Maria Reyes" role="Hygienist" note="Tells you what she's doing as she goes, and stops when you say so." />
          <Person image={jordanTran} name="Jordan Tran" role="Front desk" note="Checks your benefits and goes over the cost with you." />
        </div>
        <Link href="/about" className="mt-10 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-2 underline-offset-[6px] hover:text-teal-field">
          More about the practice
        </Link>
      </div>
    </section>
  );
}

function Person({ image, name, role, note, className = "" }: {
  image: { src: string; alt: string };
  name: string;
  role: string;
  note: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="drift relative h-[340px] overflow-hidden rounded-3xl bg-teal-light sm:h-[420px]">
        <Image src={image.src} alt={image.alt} fill className="object-cover object-top" sizes="(min-width: 1024px) 560px, 100vw" />
      </div>
      <figcaption className="mt-4">
        <p className="font-display text-2xl font-bold text-navy">{name}</p>
        <p className="font-semibold text-teal-field">{role}</p>
        <p className="mt-1 max-w-[40ch]">{note}</p>
      </figcaption>
    </figure>
  );
}
