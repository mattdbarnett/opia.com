import { Fragment } from "react";

/** Multi-line text from a textarea, with line breaks kept as <br>. */
export function Lines({ text }: { text: string }) {
  return text.split("\n").map((line, i) => (
    <Fragment key={i}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ));
}
