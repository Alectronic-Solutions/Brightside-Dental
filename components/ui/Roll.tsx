/**
 * An amount whose digits roll like a price tag when it changes. Screen readers get the plain amount.
 */
export function Roll({ value }: { value: string }) {
  const chars = value.split("");
  return (
    <>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="roll">
        {chars.map((c, i) => {
          const key = chars.length - i; // keyed from the right, so cents stay cents
          return /\d/.test(c) ? (
            <span key={key} className="roll-slot">
              <span className="roll-strip" style={{ transform: `translateY(${-Number(c) * 10}%)`, transitionDelay: `${(chars.length - i) * 35}ms` }}>
                {"0123456789".split("").map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          ) : (
            <span key={key}>{c}</span>
          );
        })}
      </span>
    </>
  );
}
