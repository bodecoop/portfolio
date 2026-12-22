const corner = "absolute size-4 border-secondary";

/** The four gold L-shaped brackets framing a preview window. */
export default function CornerBrackets() {
  return (
    <>
      <span className={`${corner} top-2 left-2 border-t-2 border-l-2`} />
      <span className={`${corner} top-2 right-2 border-t-2 border-r-2`} />
      <span className={`${corner} right-2 bottom-2 border-r-2 border-b-2`} />
      <span className={`${corner} bottom-2 left-2 border-b-2 border-l-2`} />
    </>
  );
}
