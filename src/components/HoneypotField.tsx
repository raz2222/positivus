/**
 * A field people never see and bots fill in. Clipped rather than
 * `display: none` or parked off-screen: the better scrapers skip a plainly
 * hidden field, and on an RTL page a far negative offset sits on the side the
 * page can scroll to. `tabIndex={-1}` keeps it out of the keyboard order and
 * `aria-hidden` out of the screen reader's.
 *
 * A filled trap is answered with the same thank-you page as a real
 * submission (see `isTrapped` in `src/lib/leads.ts`): an error is a hint.
 */
export const HONEYPOT_NAME = "company_site";

const HoneypotField = () => (
  <div
    aria-hidden="true"
    style={{
      position: "absolute",
      width: 1,
      height: 1,
      overflow: "hidden",
      clip: "rect(0 0 0 0)",
      clipPath: "inset(50%)",
      whiteSpace: "nowrap",
    }}
  >
    <label>
      Company website
      <input type="text" name={HONEYPOT_NAME} tabIndex={-1} autoComplete="off" defaultValue="" />
    </label>
  </div>
);

export default HoneypotField;
